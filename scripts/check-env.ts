import { z } from "zod";

const environmentSchema = z.object({
  APP_URL: z.url().default("http://localhost:3000"),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  AUTH_SECRET: z.string().min(32).optional(),
  DATABASE_URL: z.string().min(1).optional(),
});

const result = environmentSchema.safeParse(process.env);

if (!result.success) {
  console.error(
    "Environment validation failed:",
    result.error.issues.map((issue) => issue.path.join(".")).join(", "),
  );
  process.exitCode = 1;
} else {
  console.info(`Environment validation passed for ${result.data.NODE_ENV}.`);
}
