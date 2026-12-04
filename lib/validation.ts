import { z } from "zod";

// every form and API body is checked with one of these before it reaches the database

// what a server action sends back to its form: an error per field, or one message
export type FormState = { errors?: Record<string, string>; message?: string; values?: Record<string, string> };

// emails are trimmed and lowercased first, so "Ali@Test.com " and "ali@test.com" are the same account
const email = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address."));

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(50, "Name is too long."),
  email,
  password: z.string().min(8, "Password must be at least 8 characters.").max(72, "Password is too long."),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password."),
});

export const habitSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters.").max(40, "Name must be 40 characters or less."),
  description: z.string().trim().max(200, "Description must be 200 characters or less.").optional(),
  categoryId: z.string().regex(/^[a-f\d]{24}$/i, "Please choose a category."),
  timesPerWeek: z.coerce.number().int("Enter a whole number.").min(1, "Enter a number from 1 to 7.").max(7, "Enter a number from 1 to 7."),
});

export const challengeSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters.").max(60, "Title is too long."),
  description: z.string().trim().min(10, "Describe the challenge in at least 10 characters.").max(300, "Description is too long."),
  durationDays: z.coerce.number().int("Enter a whole number.").min(3, "At least 3 days.").max(90, "At most 90 days."),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(20, "Name is too long."),
  color: z.enum(["health", "fitness", "learning", "mind"], "Choose a colour."),
});

// MongoDB ids are 24 hex characters; anything else can't exist, so treat it as not found
export function isId(id: string): boolean {
  return /^[a-f\d]{24}$/i.test(id);
}

// first error message for each field, e.g. { name: "Name must be..." }
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    if (issue.path.length === 0) return { body: "Send the data as a JSON object." };
    // a missing field has type "undefined", which zod reports as invalid_type
    errors[String(issue.path[0])] ??= issue.code === "invalid_type" ? "This field is required." : issue.message;
  }
  return errors;
}
