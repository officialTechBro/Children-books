import { z } from "zod";

import type { AuthMode } from "@/types/auth";

export function createAuthSchema(mode: AuthMode) {
  return z
    .object({
      confirmPassword: z.string().optional(),
      email: z.email("Enter a valid email address"),
      fullName: z.string().optional(),
      password: z.string().min(8, "Password must be at least 8 characters"),
      remember: z.boolean(),
      terms: z.boolean(),
    })
    .superRefine((values, context) => {
      if (mode !== "signup") return;
      if (!values.fullName?.trim()) {
        context.addIssue({ code: "custom", message: "Enter your full name", path: ["fullName"] });
      }
      if (values.confirmPassword !== values.password) {
        context.addIssue({
          code: "custom",
          message: "Passwords do not match",
          path: ["confirmPassword"],
        });
      }
      if (!values.terms) {
        context.addIssue({
          code: "custom",
          message: "Accept the terms to continue",
          path: ["terms"],
        });
      }
    });
}
