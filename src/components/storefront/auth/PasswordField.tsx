"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import type { UseFormRegisterReturn } from "react-hook-form";

interface PasswordFieldProps {
  error?: string;
  id: string;
  label: string;
  registration: UseFormRegisterReturn;
  autoComplete: "current-password" | "new-password";
}

export function PasswordField({
  autoComplete,
  error,
  id,
  label,
  registration,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <Label htmlFor={id} className="font-bold text-[#334155]">
        {label} <span className="text-[#ff7a59]">*</span>
      </Label>
      <div className="relative mt-2">
        <Input
          id={id}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="h-11 rounded-xl border-[#dce3ec] bg-white px-4 pr-12 text-[#1e293b] shadow-none focus-visible:border-[#4f7df3] focus-visible:ring-[#4f7df3]/20 sm:h-12 dark:bg-white dark:text-[#1e293b]"
          {...registration}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-1 top-1/2 min-h-10 min-w-10 -translate-y-1/2 cursor-pointer rounded-lg text-[#64748b]"
        >
          {visible ? <EyeOff /> : <Eye />}
        </Button>
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-semibold text-[#c2412d]">
          {error}
        </p>
      )}
    </div>
  );
}
