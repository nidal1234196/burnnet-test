'use client';

import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { FiUser } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import Verification_Code from '@/components/auth/verification';
import { useState } from 'react';
import { Fetch } from '@/helper/fetch';
import AddPassword from '@/components/auth/createaccount';
import CreateAccount from '@/components/auth/createaccount';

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
        api: 'post/auth/emaill',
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

  const handleCreateAccount = async (password: string) => {
    try {
      const response = await Fetch({
        body: { email, password },
        api: '/api/create', 
        method: 'POST',
        host: 'server',
        loading: setIsLoading,
      });

      if (response) {
        toast.success('Account Created successful!');
        window.location.href = '/';
      } else {
        toast.error('Please try again later');
      }
    } catch (err) {
      toast.error('Something went wrong while creating your account.');
    }
  };



  const onSubmit = (data: ValidEmailSchema) => {
    checkEmail(data);

    
  };


  

    if (validEmail && !validCode) {
      return <Verification_Code email={email} onSuccess={() => setValidCode(true)} />;
    }
  
    if (validEmail && validCode) {
      return <CreateAccount handleCreateAccount={handleCreateAccount} />;
    }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-xl p-10 space-y-8"
      >
        <div className="text-center">
          <h1 className="text-5xl font-bold text-zinc-800">Create Account</h1>
          <p className="text-sm text-zinc-500 mt-4">
            Step into the future of education with our AI-guided course
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="text-zinc-800">
            <div className="relative">
              <FiUser className="absolute top-1/2 left-3 -translate-y-1/2 text-zinc-600" size={18} />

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
            className="w-full py-3 rounded-lg mt-4 font-semibold text-white bg-black transition-colors duration-200"
          >
            Next
          </motion.button>

          <div className="w-full flex items-center justify-center">
            <a
              href="/api/auth/signin"
              className="text-zinc-800 text-xs md:text-sm font-medium transition-colors hover:underline"
            >
              Already have an account? login now.
            </a>
          </div>
        </form>
      </motion.div>
    </div>
  );
}