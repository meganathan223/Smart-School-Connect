import { z } from "zod";

// Validate a student's homework submission
export const createSubmissionSchema = z
  .object({
    homeworkId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid homework ID"),

    answerText: z
      .string()
      .trim()
      .min(1, "Answer cannot be empty")
      .max(5000, "Answer cannot exceed 5000 characters"),
  })
  .strict();

// Validate teacher feedback
export const reviewSubmissionSchema = z
  .object({
    feedback: z
      .string()
      .trim()
      .min(1, "Feedback is required")
      .max(2000, "Feedback cannot exceed 2000 characters"),
  })
  .strict();
