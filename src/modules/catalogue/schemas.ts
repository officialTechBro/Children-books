import { z } from "zod";

export const catalogueQuerySchema = z.object({
  query: z.string().trim().max(120).optional(),
  category: z.string().trim().max(80).optional(),
  age: z.string().trim().max(40).optional(),
  objective: z.string().trim().max(120).optional(),
  sort: z.enum(["featured", "price-asc", "price-desc", "rating"]).default("featured"),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().min(1).max(48).default(8),
  cursor: z.string().trim().max(80).optional(),
});
