"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, LockKeyhole } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { AppLink } from "@/components/navigation/AppLink";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { AuthFormValues, AuthMode } from "@/types/auth";

import { createAuthSchema } from "./auth-schema";
import { PasswordField } from "./PasswordField";

interface AuthFormProps {
  mode: AuthMode;
}

const inputClassName =
  "mt-1.5 h-11 rounded-xl border-[#dce3ec] bg-white px-4 text-[#1e293b] shadow-none placeholder:text-[#94a3b8] focus-visible:border-[#4f7df3] focus-visible:ring-[#4f7df3]/20 sm:h-12 dark:bg-white dark:text-[#1e293b]";

export function AuthForm({ mode }: AuthFormProps) {
  const signup = mode === "signup";
  const [authenticationError, setAuthenticationError] = useState<string | null>(null);
  const {
    control,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    handleSubmit,
    register,
  } = useForm<AuthFormValues>({
    resolver: zodResolver(createAuthSchema(mode)),
    defaultValues: {
      confirmPassword: "",
      email: "",
      fullName: "",
      password: "",
      remember: false,
      terms: false,
    },
  });

  async function submitValidatedForm(values: AuthFormValues): Promise<void> {
    setAuthenticationError(null);
    if (signup) return;

    const response = await fetch("/api/testing/mock-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: values.email,
        password: values.password,
        remember: values.remember,
      }),
    });
    const result = (await response.json()) as {
      destination?: string;
      error?: string;
      success?: boolean;
    };
    if (!response.ok || !result.success || !result.destination) {
      setAuthenticationError(result.error ?? "We could not log you in. Please try again.");
      return;
    }
    window.location.assign(result.destination);
  }

  return (
    <form
      onSubmit={handleSubmit(submitValidatedForm)}
      noValidate
      className={signup ? "space-y-4" : "space-y-5"}
    >
      <div className={signup ? "grid gap-4 sm:grid-cols-2" : ""}>
        {signup && (
          <div>
            <Label htmlFor="auth-full-name" className="font-bold text-[#334155]">
              Full name <span className="text-[#ff7a59]">*</span>
            </Label>
            <Input
              id="auth-full-name"
              autoComplete="name"
              placeholder="Ada Okafor"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "auth-full-name-error" : undefined}
              className={inputClassName}
              {...register("fullName")}
            />
            {errors.fullName && (
              <p
                id="auth-full-name-error"
                role="alert"
                className="mt-1.5 text-xs font-semibold text-[#c2412d]"
              >
                {errors.fullName.message}
              </p>
            )}
          </div>
        )}

        <div>
          <Label htmlFor="auth-email" className="font-bold text-[#334155]">
            Email address <span className="text-[#ff7a59]">*</span>
          </Label>
          <Input
            id="auth-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "auth-email-error" : undefined}
            className={inputClassName}
            {...register("email")}
          />
          {errors.email && (
            <p
              id="auth-email-error"
              role="alert"
              className="mt-1.5 text-xs font-semibold text-[#c2412d]"
            >
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className={signup ? "grid gap-4 sm:grid-cols-2" : ""}>
        <PasswordField
          id="auth-password"
          label="Password"
          autoComplete={signup ? "new-password" : "current-password"}
          error={errors.password?.message}
          registration={register("password")}
        />

        {signup && (
          <PasswordField
            id="auth-confirm-password"
            label="Confirm password"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            registration={register("confirmPassword")}
          />
        )}
      </div>

      {signup ? (
        <Controller
          name="terms"
          control={control}
          render={({ field }) => (
            <div>
              <div className="flex items-start gap-3">
                <Checkbox
                  id="auth-terms"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  aria-invalid={Boolean(errors.terms)}
                  className="mt-0.5 border-[#cbd5e1] data-checked:border-[#4f7df3] data-checked:bg-[#4f7df3]"
                />
                <Label
                  htmlFor="auth-terms"
                  className="block cursor-pointer text-sm font-normal leading-6 text-[#475569]"
                >
                  I agree to the terms of service and privacy policy.
                </Label>
              </div>
              {errors.terms && (
                <p role="alert" className="mt-1.5 text-xs font-semibold text-[#c2412d]">
                  {errors.terms.message}
                </p>
              )}
            </div>
          )}
        />
      ) : (
        <div className="flex items-center justify-between gap-4">
          <Controller
            name="remember"
            control={control}
            render={({ field }) => (
              <div className="flex items-center gap-3">
                <Checkbox
                  id="auth-remember"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  className="border-[#cbd5e1] data-checked:border-[#4f7df3] data-checked:bg-[#4f7df3]"
                />
                <Label
                  htmlFor="auth-remember"
                  className="cursor-pointer font-normal text-[#475569]"
                >
                  Remember me
                </Label>
              </div>
            )}
          />
          <AppLink href="/forgot-password" className="text-sm font-semibold text-[#4f7df3]">
            Forgot password?
          </AppLink>
        </div>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="min-h-12 w-full cursor-pointer rounded-xl bg-[#4f7df3] text-base font-bold text-white shadow-[0_12px_28px_rgba(79,125,243,.24)] hover:bg-[#3a63cc] sm:min-h-13"
      >
        {isSubmitting ? "Signing in…" : signup ? "Create my account" : "Log in securely"}
        <ArrowRight />
      </Button>

      {authenticationError && (
        <Alert variant="destructive">
          <AlertTitle>Unable to log in</AlertTitle>
          <AlertDescription>{authenticationError}</AlertDescription>
        </Alert>
      )}

      {!signup && process.env.NODE_ENV !== "production" && (
        <Alert className="border-[#dce3ec] bg-[#f8fafc] text-[#334155]">
          <AlertTitle>Development demo account</AlertTitle>
          <AlertDescription className="space-y-1 text-xs">
            <span className="block">Super admin: amaka.admin@childrenbooks.test</span>
            <span className="block">Password: Demo@ChildrenBooks2026</span>
          </AlertDescription>
        </Alert>
      )}

      {signup && isSubmitSuccessful && (
        <Alert className="border-[#cfe8d8] bg-[#f0fbf4] text-[#245d38]">
          <CheckCircle2 />
          <AlertTitle>Details validated</AlertTitle>
          <AlertDescription className="text-[#38684a]">
            Account authentication is not connected yet. Your information was not stored.
          </AlertDescription>
        </Alert>
      )}

      <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#64748b]">
        <LockKeyhole className="size-4" aria-hidden="true" /> Your details are encrypted in transit
      </div>
    </form>
  );
}
