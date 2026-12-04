"use server";

import { generateText, Output } from "ai";
import { google } from "@ai-sdk/google";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export type Suggestion = { name: string; description: string; timesPerWeek: number; categoryId: string; categoryName: string };
export type SuggestState = { error?: string; suggestions?: Suggestion[] };

// with a Gemini key (free from Google AI Studio) we use Gemini, otherwise Claude through Vercel AI Gateway
const model = process.env.GOOGLE_GENERATIVE_AI_API_KEY ? google("gemini-flash-latest") : "anthropic/claude-haiku-5.5";

// asks the AI model for three habits that fit the user's goal
export async function suggestHabits(_prev: SuggestState, formData: FormData): Promise<SuggestState> {
  await requireUser();
  const goal = String(formData.get("goal") ?? "").trim();
  if (goal.length < 5) return { error: "Describe your goal in at least 5 characters." };
  if (goal.length > 200) return { error: "Keep your goal under 200 characters." };

  const categories = await prisma.category.findMany({ select: { id: true, name: true } });
  const names = categories.map((c) => c.name);

  try {
    const { output } = await generateText({
      model,
      // the schema makes the model answer in this exact shape, and the answer is checked against it
      output: Output.object({
        schema: z.object({
          habits: z.array(
            z.object({
              name: z.string().max(40),
              description: z.string().max(200),
              timesPerWeek: z.number().int().min(1).max(7),
              category: z.string(),
            })
          ),
        }),
      }),
      prompt: `A university student wants to: "${goal}". Suggest 3 small daily habits that help. Keep names short. Each category must be one of: ${names.join(", ")}.`,
    });

    // keep only suggestions whose category really exists, and attach its id
    const suggestions: Suggestion[] = [];
    for (const habit of output.habits) {
      const category = categories.find((c) => c.name === habit.category);
      if (category) suggestions.push({ ...habit, categoryId: category.id, categoryName: category.name });
    }
    return { suggestions };
  } catch (error) {
    console.error(error);
    return { error: "The suggestion service isn't available right now. Try again later." };
  }
}
