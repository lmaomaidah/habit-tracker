"use client"; // runs in the browser so it can show errors and a "Saving..." state

import { useActionState } from "react"; // React tool that runs a server function from a form and keeps its result
import type { FormState } from "@/lib/validation"; // the type of the server's reply
import Button from "./Button"; // our styled button
import FormField, { inputStyle } from "./FormField"; // a label + input + error box, and the input look

interface HabitFormProps { // what this component needs
  categories: { id: string; name: string }[]; // categories for the dropdown
  action: (prev: FormState, formData: FormData) => Promise<FormState>; // the server function to run (add or update)
  habit?: { name: string; description: string; timesPerWeek: number; category: { id: string } }; // the habit's current values when editing
  submitLabel: string; // text on the submit button
} // end of props

// the habit form, used on both the add and edit pages
export default function HabitForm({ categories, action, habit, submitLabel }: HabitFormProps) { // the component
  const [state, formAction, pending] = useActionState(action, {}); // state = server reply, formAction = what the form runs, pending = still working
  const errors = state.errors ?? {}; // the field errors (or none)

  return ( // what it shows
    <form action={formAction} noValidate className="max-w-md"> {/* the form (noValidate: let our server do the checking) */}
      {state.message && <p className="mb-6 rounded-2xl bg-mind p-4 font-semibold">{state.message}</p>} {/* message from the server, if any */}

      <FormField label="Habit name" error={errors.name}> {/* name field with its error */}
        <input name="name" defaultValue={habit?.name} className={inputStyle} /> {/* name box (filled in when editing) */}
      </FormField> {/* end of name field */}

      <FormField label="Description (optional)" error={errors.description}> {/* description field with its error */}
        <input name="description" defaultValue={habit?.description} className={inputStyle} /> {/* description box */}
      </FormField> {/* end of description field */}

      <FormField label="Category" error={errors.categoryId}> {/* category field with its error */}
        <select name="categoryId" defaultValue={habit?.category.id ?? ""} className={inputStyle}> {/* category dropdown */}
          <option value="">Choose a category</option> {/* empty first choice */}
          {categories.map((category) => ( // one choice for each category
            <option key={category.id} value={category.id}>{category.name}</option> // the choice
          ))} {/* end of choices loop */}
        </select> {/* end of dropdown */}
      </FormField> {/* end of category field */}

      <FormField label="Times per week" error={errors.timesPerWeek}> {/* days per week field with its error */}
        <input name="timesPerWeek" type="number" defaultValue={habit?.timesPerWeek} className={inputStyle} /> {/* number box */}
      </FormField> {/* end of days field */}

      <Button type="submit" disabled={pending}>{pending ? "Saving..." : submitLabel}</Button> {/* submit button, says "Saving..." while working */}
    </form> // end of form
  ); // end of what it shows
} // end of HabitForm
