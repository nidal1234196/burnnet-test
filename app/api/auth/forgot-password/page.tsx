'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { FiUser } from 'react-icons/fi';

import Verification_Code from '@/components/auth/verification';
import ForgotPassword from '@/components/auth/password';
import { Fetch } from "@/helper/fetch";


const validEmailSchema = z.object({
  email: z.string().email({ message: 'Enter a valid email' }),
});
type ValidEmailSchema = z.infer<typeof validEmailSchema>;

export default function SignUp() {
  const [validEmail, setValidEmail] = useState(false);
  const [validCode, setValidCode] = useState(false);
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ValidEmailSchema>({
    resolver: zodResolver(validEmailSchema),
    defaultValues: {
      email: ""
    }
  });

  const checkEmail = async (data: ValidEmailSchema) => {
    try {
      const response = await Fetch({
        body: { email: data.email },
        api: 'post/auth/email',
        method: 'POST',
        host: 'server',
        loading: setIsLoading,
      });

      if (response) {
        setEmail(data.email);
        setValidEmail(true);
        toast.success('Verification code sent!');
      } else {
        toast.error('Please try again later');
      }
    } catch (err) {
      toast.error('Something went wrong while verifying your email.');
    }
  };

  const handlePasswordReset = async (password: string) => {
    try {
      const response = await Fetch({
        body: { email, password },
        api: '/auth/reset-password',
        method: 'POST',
        host: 'server',
        loading: setIsLoading,
      });

      if (response) {
        toast.success('Password reset successful!');
        window.location.href = '/auth/signin';
      } else {
        toast.error('Please try again later');
      }
    } catch (err) {
      toast.error('Something went wrong while resetting your password.');
    }
  };

  if (validEmail && !validCode) {
    return <Verification_Code email={email} onSuccess={() => setValidCode(true)} />;
  }

  if (validEmail && validCode) {
    return <ForgotPassword handlePasswordReset={handlePasswordReset} />;
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 relative">

      {/* Email form */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-xl p-10 space-y-8"
      >
        <div className="text-center">
          <h1 className="text-4xl font-bold text-zinc-800">Forgot Your Password?</h1>
          <p className="text-sm text-zinc-500 mt-4">
            Change password from here
          </p>
        </div>

        <form onSubmit={handleSubmit(checkEmail)} className="space-y-5 w-full">
          <div className="text-zinc-800">
            <div className="relative">
              <FiUser
                className="absolute top-1/2 left-3 -translate-y-1/2 text-zinc-600"
                size={18}
              />

              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="email"
                    placeholder="example@email.com"
                    className={`w-full pl-10 pr-4 py-3 text-sm rounded-lg border ${errors.email ? 'border-red-500' : 'border-zinc-300'
                      } focus:ring-2 focus:ring-black transition-all duration-200 placeholder-zinc-500`}
                    autoComplete="email"
                  />
                )}
              />
            </div>

            {errors.email && (
              <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
            )}
          </div>


          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full py-3 rounded-lg font-semibold text-white bg-black transition-colors duration-200"
          >
            Next
          </motion.button>
        </form>
      </motion.section>

      <div className="w-full flex items-center justify-center gap-2 text-black text-sm">
        <Link href="/auth/signin" className="underline cursor-pointer">
          Remember Your Password? Back to Sign In
        </Link>
      </div>
    </div>
  );
}
