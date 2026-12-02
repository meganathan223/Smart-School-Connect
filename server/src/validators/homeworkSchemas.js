import { z } from "zod";

// Validate data when a teacher creates homework
export const createHomeworkSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Title must contain at least 3 characters")
      .max(100, "Title cannot exceed 100 characters"),

    description: z
      .string()
      .trim()
      .min(5, "Description is required")
      .max(2000, "Description cannot exceed 2000 characters"),

    // MongoDB ObjectId of the selected class
    classId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid class ID"),

    // Convert the incoming date string into a JavaScript Date
    dueDate: z.coerce.date(),

    // If no status is supplied, publish the homework
    status: z.enum(["draft", "published"]).default("draft"),
  })
  .strict();
