import { z } from "zod"; // library for checking that data has the right shape

// every form and API request is checked with one of these rules before it reaches the database

// what an action sends back to its form: an error per field, a message, or what the user typed
export type FormState = { errors?: Record<string, string>; message?: string; values?: Record<string, string> }; // the reply shape

// emails get trimmed and lowercased first, so "Ali@Test.com " and "ali@test.com" are the same
const email = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address.")); // email rule

// rules for the sign-up form
export const registerSchema = z.object({ // the sign-up fields
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(50, "Name is too long."), // name: 2 to 50 characters
  email, // email: uses the rule above
  password: z.string().min(8, "Password must be at least 8 characters.").max(72, "Password is too long."), // password: 8 to 72 characters
}); // end of registerSchema

// rules for the login form
export const loginSchema = z.object({ // the login fields
  email, // email: uses the rule above
  password: z.string().min(1, "Enter your password."), // password: can't be empty
}); // end of loginSchema

// rules for the habit form
export const habitSchema = z.object({ // the habit fields
  name: z.string().trim().min(3, "Name must be at least 3 characters.").max(40, "Name must be 40 characters or less."), // name: 3 to 40 characters
  description: z.string().trim().max(200, "Description must be 200 characters or less.").optional(), // description: optional, up to 200 characters
  categoryId: z.string().regex(/^[a-f\d]{24}$/i, "Please choose a category."), // category: must be a valid id
  timesPerWeek: z.coerce.number().int("Enter a whole number.").min(1, "Enter a number from 1 to 7.").max(7, "Enter a number from 1 to 7."), // days per week: whole number from 1 to 7
}); // end of habitSchema

// rules for the challenge form
export const challengeSchema = z.object({ // the challenge fields
  title: z.string().trim().min(3, "Title must be at least 3 characters.").max(60, "Title is too long."), // title: 3 to 60 characters
  description: z.string().trim().min(10, "Describe the challenge in at least 10 characters.").max(300, "Description is too long."), // description: 10 to 300 characters
  durationDays: z.coerce.number().int("Enter a whole number.").min(3, "At least 3 days.").max(90, "At most 90 days."), // length: 3 to 90 days
}); // end of challengeSchema

// rules for the category form
export const categorySchema = z.object({ // the category fields
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(20, "Name is too long."), // name: 2 to 20 characters
  color: z.enum(["health", "fitness", "learning", "mind"], "Choose a colour."), // colour: must be one of these four
}); // end of categorySchema

// database ids are 24 letters/numbers (0-9, a-f); anything else can't exist
export function isId(id: string): boolean { // id = the text to check
  return /^[a-f\d]{24}$/i.test(id); // true if it looks like a real id
} // end of isId

// picks the first error message for each field, like { name: "Name must be..." }
export function fieldErrors(error: z.ZodError): Record<string, string> { // error = all problems zod found
  const errors: Record<string, string> = {}; // start with no errors
  for (const issue of error.issues) { // go through each problem
    if (issue.path.length === 0) return { body: "Send the data as a JSON object." }; // the whole thing was wrong, not one field
    // a missing field shows as "invalid_type", so we say "required" instead
    errors[String(issue.path[0])] ??= issue.code === "invalid_type" ? "This field is required." : issue.message; // keep only the first error per field
  } // end of loop
  return errors; // give back the errors
} // end of fieldErrors
