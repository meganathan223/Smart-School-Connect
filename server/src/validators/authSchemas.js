import { z } from "zod";

// Rules for student registration
export const registerSchema = z
  .object({
    // Name must contain at least 2 characters
    name: z
      .string()
      .trim()
      .min(2, "Name must contain at least 2 characters")
      .max(80),

    // Email must be valid
    email: z.string().trim().toLowerCase().max(254).pipe(z.email()),

    // Password must contain at least 8 characters
    password: z
      .string()
      .min(8, "Password must contain at least 8 characters")
      .max(72),
  })
  .strict();

// Rules for login
export const loginSchema = z
  .object({
    email: z.string().trim().toLowerCase().pipe(z.email()),

    password: z.string().min(1, "Password is required").max(72),
  })
  .strict();
