"use client"; // useActionState shows the server action's errors and a "Saving..." state

import { useActionState } from "react";
import type { FormState } from "@/lib/validation";
import Button from "./Button";
import FormField, { inputStyle } from "./FormField";

interface HabitFormProps {
  categories: { id: string; name: string }[];
  action: (prev: FormState, formData: FormData) => Promise<FormState>; // createHabit or updateHabit
  habit?: { name: string; description: string; timesPerWeek: number; category: { id: string } }; // when editing
  submitLabel: string;
}

export default function HabitForm({ categories, action, habit, submitLabel }: HabitFormProps) {
  const [state, formAction, pending] = useActionState(action, {});
  const errors = state.errors ?? {};

  return (
    <form action={formAction} noValidate className="max-w-md">
      {state.message && <p className="mb-6 rounded-2xl bg-mind p-4 font-semibold">{state.message}</p>}

      <FormField label="Habit name" error={errors.name}>
        <input name="name" defaultValue={habit?.name} className={inputStyle} />
      </FormField>

      <FormField label="Description (optional)" error={errors.description}>
        <input name="description" defaultValue={habit?.description} className={inputStyle} />
      </FormField>

      <FormField label="Category" error={errors.categoryId}>
        <select name="categoryId" defaultValue={habit?.category.id ?? ""} className={inputStyle}>
          <option value="">Choose a category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>
      </FormField>

      <FormField label="Times per week" error={errors.timesPerWeek}>
        <input name="timesPerWeek" type="number" defaultValue={habit?.timesPerWeek} className={inputStyle} />
      </FormField>

      <Button type="submit" disabled={pending}>{pending ? "Saving..." : submitLabel}</Button>
    </form>
  );
}
