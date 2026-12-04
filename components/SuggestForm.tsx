"use client"; // useActionState keeps the AI's suggestions on screen after the form is sent

import { useActionState } from "react";
import { addSuggestedHabit } from "@/actions/habits";
import { suggestHabits } from "@/actions/suggest";
import Button from "./Button";
import FormField, { inputStyle } from "./FormField";

export default function SuggestForm() {
  const [state, formAction, pending] = useActionState(suggestHabits, {});

  return (
    <div>
      <form action={formAction} noValidate className="mb-10 max-w-md">
        <FormField label="What do you want to get better at?" error={state.error}>
          <input name="goal" placeholder="e.g. sleep better before exams" className={inputStyle} />
        </FormField>
        <Button type="submit" disabled={pending}>{pending ? "Thinking..." : "Suggest habits"}</Button>
      </form>

      <div className="grid gap-4 sm:grid-cols-3">
        {state.suggestions?.map((habit) => (
          // each suggestion is its own small form; the hidden inputs are the habit to add
          <form key={habit.name} action={addSuggestedHabit} className="flex flex-col justify-between gap-4 rounded-3xl bg-surface p-5">
            <div>
              <h2 className="mb-1 text-xl font-bold">{habit.name}</h2>
              <p className="mb-2 text-sm font-medium">{habit.categoryName}, {habit.timesPerWeek}x a week</p>
              <p className="text-ink/80">{habit.description}</p>
            </div>
            <input type="hidden" name="name" value={habit.name} />
            <input type="hidden" name="description" value={habit.description} />
            <input type="hidden" name="categoryId" value={habit.categoryId} />
            <input type="hidden" name="timesPerWeek" value={habit.timesPerWeek} />
            <Button type="submit">Add to my habits</Button>
          </form>
        ))}
      </div>
    </div>
  );
}
