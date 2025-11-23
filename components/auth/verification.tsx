'use client'

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { GoArrowRight } from "react-icons/go";
import { z } from "zod";
import { Fetch } from "@/helper/fetch";
import { Button } from "../ui/button";

export const verificationSchema = z.object({
  code: z.string().min(6)
});

export type VerificationSchema = z.infer<typeof verificationSchema>;

type VerificationCodeProps = {
  email: string;
  onSuccess: (data: VerificationSchema) => void;
};

export default function Verification_Code({ email, onSuccess }: VerificationCodeProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [codeDigits, setCodeDigits] = useState<string[]>(Array(6).fill(""));

  const { control, handleSubmit, setValue } = useForm<VerificationSchema>({
    resolver: zodResolver(verificationSchema),
    defaultValues: { code: "" }
  });

  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // Send verification code on mount
  useEffect(() => {
    const sendVerificationCode = async (email: string) => {
      try {
        setIsLoading(true);
        await Fetch({
          body: { email },
          api: "post/auth/verification",
          method: "POST",
          host: "server",
          loading: setIsLoading
        });
      } finally {
        setIsLoading(false);
      }
    };

    if (email) sendVerificationCode(email);
  }, [email]);

  // Clear code from server
  const codeCleaner = async (email: string) => {
    await Fetch({
      body: { email },
      api: "post/auth/clean",
      method: "POST",
      host: "server",
      loading: setIsLoading
    });
  };

  // Verify code
  const verifyUser = async () => {
    const code = codeDigits.join("");
    if (code.length !== 6) {
      alert("Please enter the full 6-digit code.");
      return;
    }

    try {
      setIsLoading(true);
      const response = await Fetch({
        body: { email, code },
        api: "post/auth/verify",
        method: "POST",
        host: "server",
        loading: setIsLoading
      });
      if (response) {
        onSuccess({ code });
        codeCleaner(email);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle digit change
  const handleInputChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;

    const newDigits = [...codeDigits];
    newDigits[index] = value;
    setCodeDigits(newDigits);
    setValue("code", newDigits.join(""));

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace") {
      if (codeDigits[index]) {
        const newDigits = [...codeDigits];
        newDigits[index] = "";
        setCodeDigits(newDigits);
        setValue("code", newDigits.join(""));
      } else if (index > 0) {
        inputsRef.current[index - 1]?.focus();
      }
      e.preventDefault();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputsRef.current[index - 1]?.focus();
      e.preventDefault();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputsRef.current[index + 1]?.focus();
      e.preventDefault();
    }
  };

  // Handle paste
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const paste = e.clipboardData.getData("text").trim();
    if (/^\d{6}$/.test(paste)) {
      const newDigits = paste.split("");
      setCodeDigits(newDigits);
      setValue("code", newDigits.join(""));
      newDigits.forEach((digit, i) => {
        if (inputsRef.current[i]) inputsRef.current[i]!.value = digit;
      });
      inputsRef.current[5]?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6 relative space-y-5">
      <motion.div
        key="verification-code"
        className="w-full max-w-md p-8 sm:p-10 glass bg-white border rounded-2xl text-center text-gray-100 font-sans"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-black mb-2">
          Verify Your Email
        </h1>
        <p className="text-sm text-gray-400 mb-4 md:mb-8">
          We've sent a 6-digit code to your email address
        </p>

        <form className="space-y-6" onSubmit={handleSubmit(verifyUser)} spellCheck={false} noValidate>
          <Controller
            name="code"
            control={control}
            render={() => (
              <div className="flex justify-center space-x-2  md:space-x-3 mb-4">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <input
                    key={i}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={codeDigits[i]}
                    className="md:w-12 md:h-12 h-10 w-10 text-2xl text-center rounded-lg bg-gray-100 border text-black border-gray-200 focus:ring-2 focus:ring-[#F74C3C] focus:outline-none transition-all duration-200"
                    ref={(el) => { inputsRef.current[i] = el; }}
                    onChange={(e) => handleInputChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    onPaste={handlePaste}
                    aria-label={`Digit ${i + 1}`}
                  />
                ))}
              </div>
            )}
          />

          <Button
            variant="default"
            onClick={handleSubmit(verifyUser)}
            className="w-full py-3 text-white rounded-lg shadow-lg bg-[#F74C3C] hover:bg-[#EB3221] transition-colors duration-200 flex items-center justify-center gap-2"
            disabled={isLoading}
          >
            {isLoading ? 'Verifying...' : <>Verify <GoArrowRight className="text-xl" /></>}
          </Button>
        </form>
      </motion.div>
    </div>
  );
}
