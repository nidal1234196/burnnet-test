'use client';

import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { FiUser, FiLock } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { signIn } from 'next-auth/react';
import { toast } from 'sonner';

const schema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string(),
});

type FormData = z.infer<typeof schema>;

export default function Signin() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    const result = await signIn('credentials', {
      redirect: false,
      email: data.email,
      password: data.password,
    });

    if (result?.error) {
      toast.error('Invalid email or password');
    } else {
      toast.success('Logged in successfully!');
      window.location.href = '/dashboard';
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-xl p-10 space-y-8"
      >
        <div className="text-center">
          <h1 className="text-5xl font-bold text-zinc-800">Sign In</h1>
          <p className="text-sm text-zinc-500 mt-4">
            Step into the future of education with our AI-guided course
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Email */}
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

          {/* Password */}
          <div className="relative text-zinc-800">
            <FiLock className="absolute top-1/2 left-3 transform -translate-y-1/2 text-zinc-600" size={18} />
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="password"
                  placeholder="Password"
                  className={`w-full pl-10 pr-4 py-3 text-sm rounded-lg border ${
                    errors.password ? 'border-red-500' : 'border-zinc-300'
                  } focus:ring-2 focus:ring-black focus:outline-none transition-all duration-200 placeholder-zinc-500`}
                  autoComplete="current-password"
                />
              )}
            />
            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
          </div>

          <div className="w-full flex items-center justify-end">
            <a href="/auth/forgot-password" className="text-zinc-800 text-sm font-medium transition-colors hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Submit */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full py-3 rounded-lg font-semibold text-white bg-black transition-colors duration-200"
          >
            Log In
          </motion.button>

          <div className="w-full flex items-center justify-center">
            <a
              href="/api/auth/create"
              className="text-zinc-800 text-xs md:text-sm font-medium transition-colors hover:underline"
            >
              Not registered yet? Create your account now.
            </a>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
