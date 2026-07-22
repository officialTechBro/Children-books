import "server-only";

import { z } from "zod";

const optionalSecret = z.string().trim().min(1).optional();

const serverEnvironmentSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  APP_URL: z.url().default("http://localhost:3000"),
  LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"]).default("info"),
  DATABASE_URL: optionalSecret,
  AUTH_SECRET: z.string().min(32).optional(),
  PAYSTACK_SECRET_KEY: optionalSecret,
  CLOUDINARY_CLOUD_NAME: optionalSecret,
  CLOUDINARY_API_KEY: optionalSecret,
  CLOUDINARY_API_SECRET: optionalSecret,
  ERROR_REPORTING_DSN: z.url().optional().or(z.literal("")),
});

const publicEnvironmentSchema = z.object({
  NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY: optionalSecret,
  NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: optionalSecret,
});

export type ServerEnvironment = z.infer<typeof serverEnvironmentSchema>;
export type PublicEnvironment = z.infer<typeof publicEnvironmentSchema>;

let cachedServerEnvironment: ServerEnvironment | undefined;

export function getServerEnvironment(): ServerEnvironment {
  cachedServerEnvironment ??= serverEnvironmentSchema.parse(process.env);
  return cachedServerEnvironment;
}

export function getPublicEnvironment(): PublicEnvironment {
  return publicEnvironmentSchema.parse({
    NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY,
    NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  });
}

const productionKeys = [
  "DATABASE_URL",
  "AUTH_SECRET",
  "PAYSTACK_SECRET_KEY",
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
] as const satisfies readonly (keyof ServerEnvironment)[];

export function getEnvironmentReadiness(): { ready: boolean; missingCount: number } {
  const environment = getServerEnvironment();

  if (environment.NODE_ENV !== "production") {
    return { ready: true, missingCount: 0 };
  }

  const missingCount = productionKeys.filter((key) => !environment[key]).length;
  return { ready: missingCount === 0, missingCount };
}
