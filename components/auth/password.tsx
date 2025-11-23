'use client'

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from 'zod';
import { toast } from "sonner";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Label } from "../ui/label";

export const forgotPasswordSchema = z
    .object({
        password: z.string().min(6, { message: 'Password must be at least 6 characters long' }),
        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords do not match',
        path: ['confirmPassword'],
    });

export type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPassword({ handlePasswordReset }: { handlePasswordReset: (password: string) => Promise<void> }) {
    const [isLoading, setIsLoading] = useState(false);
    const [passwordStrength, setPasswordStrength] = useState(0);

    const {
        control,
        handleSubmit,
        register,
        formState: { errors },
    } = useForm<ForgotPasswordSchema>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: {
            password: '',
            confirmPassword: '',
        }
    });

    const evaluatePasswordStrength = (password: string) => {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        setPasswordStrength(strength);
    };

    const onSubmit = async (data: ForgotPasswordSchema) => {
        setIsLoading(true);
        try {
            await handlePasswordReset(data.password);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 sm:p-10 w-full max-w-xl shadow-lg"
        >
            <div className="text-center mb-6">
                <h1 className="text-3xl font-bold bg-linear-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">
                    Reset Password
                </h1>
                <p className="text-sm text-gray-400">Enter your new password below</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Password */}
                <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                        <div className="flex flex-col space-y-1">
                            <Label htmlFor="password">New Password</Label>
                            <Input
                                {...field}
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                onChange={(e) => {
                                    field.onChange(e.target.value);
                                    evaluatePasswordStrength(e.target.value);
                                }}
                            />
                            {errors.password && (
                                <p className="text-red-500 text-sm">{errors.password.message}</p>
                            )}
                            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                <div
                                    className={`h-full rounded-full transition-all duration-300 ${
                                        passwordStrength <= 1
                                            ? 'bg-red-400 w-1/4'
                                            : passwordStrength <= 3
                                            ? 'bg-yellow-400 w-2/4'
                                            : 'bg-green-400 w-full'
                                    }`}
                                />
                            </div>
                            <p className="text-xs mt-1 text-gray-400">
                                Password strength: {['None', 'Weak', 'Medium', 'Strong'][Math.min(passwordStrength, 3)]}
                            </p>
                        </div>
                    )}
                />

                {/* Confirm Password */}
                <div className="flex flex-col space-y-1">
                    <Label htmlFor="confirmPassword">Confirm New Password</Label>
                    <Input
                        {...register("confirmPassword")}
                        id="confirmPassword"
                        type="password"
                        placeholder="••••••••"
                    />
                    {errors.confirmPassword && (
                        <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>
                    )}
                </div>

                <Button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-transparent rounded-lg bg-linear-to-r from-indigo-500 to-purple-600 text-white font-medium hover:from-indigo-600 hover:to-purple-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-lg shadow-indigo-500/30"
                >
                    Reset Password
                </Button>
            </form>
        </motion.section>
    );
}
