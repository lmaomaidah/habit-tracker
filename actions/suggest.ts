"use server"; // these functions run on the server, but forms can call them directly

import { generateText, Output } from "ai"; // tools to ask an AI model for an answer
import { google } from "@ai-sdk/google"; // lets us use Google's Gemini AI
import { z } from "zod"; // library for describing and checking the shape of data
import { prisma } from "@/lib/prisma"; // our connection to the database
import { requireUser } from "@/lib/session"; // gets the logged-in user, or sends them away

export type Suggestion = { name: string; description: string; timesPerWeek: number; categoryId: string; categoryName: string }; // what one AI-suggested habit looks like
export type SuggestState = { error?: string; suggestions?: Suggestion[] }; // what we send back to the page: an error or a list of suggestions

// if we have a Gemini key use Gemini, otherwise use Claude through Vercel AI Gateway
const model = process.env.GOOGLE_GENERATIVE_AI_API_KEY ? google("gemini-flash-latest") : "anthropic/claude-haiku-5.5"; // pick which AI to use

// asks the AI for three habits that match the user's goal
export async function suggestHabits(_prev: SuggestState, formData: FormData): Promise<SuggestState> { // gets the goal form, returns suggestions or an error
  await requireUser(); // make sure someone is logged in
  const goal = String(formData.get("goal") ?? "").trim(); // read the goal they typed, without extra spaces
  if (goal.length < 5) return { error: "Describe your goal in at least 5 characters." }; // too short: show an error
  if (goal.length > 200) return { error: "Keep your goal under 200 characters." }; // too long: show an error

  const categories = await prisma.category.findMany({ select: { id: true, name: true } }); // get all categories from the database
  const names = categories.map((c) => c.name); // make a list of just the category names

  try { // try to ask the AI
    const { output } = await generateText({ // send the question to the AI and wait for the answer
      model, // which AI to use
      // tell the AI exactly what shape the answer must have (it gets checked too)
      output: Output.object({ // we want an object back
        schema: z.object({ // the object's shape
          habits: z.array( // a list of habits
            z.object({ // each habit has:
              name: z.string().max(40), // a short name
              description: z.string().max(200), // a description
              timesPerWeek: z.number().int().min(1).max(7), // how many days a week (1 to 7)
              category: z.string(), // which category it belongs to
            }) // end of one habit
          ), // end of the list
        }), // end of the object
      }), // end of the output shape
      prompt: `A university student wants to: "${goal}". Suggest 3 small daily habits that help. Keep names short. Each category must be one of: ${names.join(", ")}.`, // the question we ask the AI
    }); // end of generateText

    // keep only suggestions with a real category, and add that category's id
    const suggestions: Suggestion[] = []; // start with an empty list
    for (const habit of output.habits) { // go through each habit the AI gave us
      const category = categories.find((c) => c.name === habit.category); // find the matching category
      if (category) suggestions.push({ ...habit, categoryId: category.id, categoryName: category.name }); // if found, add it to our list
    } // end of loop
    return { suggestions }; // send the suggestions back to the page
  } catch (error) { // if the AI call failed
    console.error(error); // print the error in the server log
    return { error: "The suggestion service isn't available right now. Try again later." }; // show a friendly error
  } // end of try/catch
} // end of suggestHabits
