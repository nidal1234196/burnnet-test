'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiLock, FiUser } from 'react-icons/fi';
import { toast } from 'sonner';

export default function CreateAccount({
  handleCreateAccount,
}: {
  handleCreateAccount: (password: string) => void;
}) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!firstName || !lastName || !password || !confirm) {
      toast.error('Please fill in all fields');
      return;
    }

    if (password !== confirm) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, password }),
      });

      setLoading(false);

      if (res.ok) {
        toast.success('Account created successfully!');
        handleCreateAccount(password);  // ✅ FIXED — sends password back
      } else {
        const data = await res.json();
        toast.error(data?.message || 'Something went wrong');
      }
    } catch (err) {
      setLoading(false);
      toast.error('Error creating account');
      console.error(err);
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
          <h1 className="text-3xl font-bold text-zinc-800">Create Account</h1>
          <p className="text-sm text-zinc-500 mt-1">
            Enter your details to create a new account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* First Name */}
          <div className="relative text-zinc-800">
            <FiUser className="absolute top-1/2 left-3 -translate-y-1/2 text-zinc-600" size={18} />
            <input
              type="text"
              placeholder="First Name"
              className="w-full pl-10 pr-4 py-3 text-sm rounded-lg border border-zinc-300 focus:ring-2 focus:ring-black focus:outline-none transition-all duration-200 placeholder-zinc-500"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>

          {/* Last Name */}
          <div className="relative text-zinc-800">
            <FiUser className="absolute top-1/2 left-3 transform -translate-y-1/2 text-zinc-600" size={18} />
            <input
              type="text"
              placeholder="Last Name"
              className="w-full pl-10 pr-4 py-3 text-sm rounded-lg border border-zinc-300 focus:ring-2 focus:ring-black focus:outline-none transition-all duration-200 placeholder-zinc-500"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="relative text-zinc-800">
            <FiLock className="absolute top-1/2 left-3 transform -translate-y-1/2 text-zinc-600" size={18} />
            <input
              type="password"
              placeholder="Enter password"
              className="w-full pl-10 pr-4 py-3 text-sm rounded-lg border border-zinc-300 focus:ring-2 focus:ring-black focus:outline-none transition-all duration-200 placeholder-zinc-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Confirm Password */}
          <div className="relative text-zinc-800">
            <FiLock className="absolute top-1/2 left-3 transform -translate-y-1/2 text-zinc-600" size={18} />
            <input
              type="password"
              placeholder="Confirm password"
              className="w-full pl-10 pr-4 py-3 text-sm rounded-lg border border-zinc-300 focus:ring-2 focus:ring-black focus:outline-none transition-all duration-200 placeholder-zinc-500"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </div>

          {/* Submit Button */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg font-semibold text-white bg-black transition-colors duration-200"
          >
            {loading ? 'Creating...' : 'Create Account'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
