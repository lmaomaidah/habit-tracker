"use client"; // runs in the browser so the AI's suggestions stay on screen after the form is sent

import { useActionState } from "react"; // React tool that runs a server function from a form and keeps its result
import { addSuggestedHabit } from "@/actions/habits"; // the server function that saves a suggested habit
import { suggestHabits } from "@/actions/suggest"; // the server function that asks the AI
import Button from "./Button"; // our styled button
import FormField, { inputStyle } from "./FormField"; // a label + input + error box, and the input look

// the AI habit ideas form and its results
export default function SuggestForm() { // the component
  const [state, formAction, pending] = useActionState(suggestHabits, {}); // state = AI reply, formAction = what the form runs, pending = AI still thinking

  return ( // what it shows
    <div> {/* box that holds everything */}
      <form action={formAction} noValidate className="mb-10 max-w-md"> {/* the goal form */}
        <FormField label="What do you want to get better at?" error={state.error}> {/* goal field with its error */}
          <input name="goal" placeholder="e.g. sleep better before exams" className={inputStyle} /> {/* goal text box */}
        </FormField> {/* end of goal field */}
        <Button type="submit" disabled={pending}>{pending ? "Thinking..." : "Suggest habits"}</Button> {/* submit button, says "Thinking..." while waiting */}
      </form> {/* end of goal form */}

      {/* while the AI is working, show a message and three pulsing placeholder cards */}
      {pending && ( // if still waiting for the AI
        <div aria-live="polite"> {/* screen readers announce this */}
          <p className="mb-4 flex items-center gap-3 font-medium"> {/* waiting message */}
            <span className="size-3 rounded-full bg-ink motion-safe:animate-pulse" /> {/* small pulsing dot */}
            Asking the AI for ideas. This can take a few seconds. {/* message text */}
          </p> {/* end of message */}
          <div className="grid gap-4 sm:grid-cols-3"> {/* row of placeholder cards */}
            {[0, 1, 2].map((i) => ( // make 3 cards
              <div key={i} className="h-52 rounded-3xl bg-surface motion-safe:animate-pulse" /> // one pulsing card
            ))} {/* end of cards loop */}
          </div> {/* end of row */}
        </div> // end of waiting box
      )} {/* end of waiting check */}

      {!pending && ( // when the AI is done
        <div className="grid gap-4 sm:grid-cols-3"> {/* row of suggestion cards */}
          {state.suggestions?.map((habit) => ( // one card for each suggestion (if any)
            // each suggestion is its own small form; the hidden fields hold the habit to add
            <form key={habit.name} action={addSuggestedHabit} className="flex flex-col justify-between gap-4 rounded-3xl bg-surface p-5"> {/* the card / form */}
              <div> {/* top part */}
                <h2 className="mb-1 text-xl font-bold">{habit.name}</h2> {/* habit name */}
                <p className="mb-2 text-sm font-medium">{habit.categoryName}, {habit.timesPerWeek}x a week</p> {/* category and days per week */}
                <p className="text-ink/80">{habit.description}</p> {/* description */}
              </div> {/* end of top part */}
              <input type="hidden" name="name" value={habit.name} /> {/* hidden: the name to save */}
              <input type="hidden" name="description" value={habit.description} /> {/* hidden: the description to save */}
              <input type="hidden" name="categoryId" value={habit.categoryId} /> {/* hidden: the category to save */}
              <input type="hidden" name="timesPerWeek" value={habit.timesPerWeek} /> {/* hidden: the days per week to save */}
              <Button type="submit">Add to my habits</Button> {/* button that saves this habit */}
            </form> // end of card
          ))} {/* end of suggestions loop */}
        </div> // end of row
      )} {/* end of done check */}
    </div> // end of box
  ); // end of what it shows
} // end of SuggestForm
