"use client"; // runs in the browser so it can show errors and messages from the server

import { useActionState } from "react"; // React tool that runs a server function from a form and keeps its result
import { createChallenge } from "@/actions/challenges"; // the server function that makes a challenge
import Button from "./Button"; // our styled button
import FormField, { inputStyle } from "./FormField"; // a label + input + error box, and the input look

// the form to make a new challenge (coach page)
export default function ChallengeForm() { // the component
  const [state, formAction, pending] = useActionState(createChallenge, {}); // state = server reply, formAction = what the form runs, pending = still working
  const errors = state.errors ?? {}; // the field errors (or none)

  return ( // what it shows
    <form action={formAction} noValidate className="max-w-md"> {/* the form (noValidate: let our server do the checking) */}
      {state.message && <p className="mb-5 rounded-2xl bg-health p-4 font-semibold">{state.message}</p>} {/* green success message, if any */}

      <FormField label="Title" error={errors.title}> {/* title field with its error */}
        <input name="title" defaultValue={state.values?.title} className={inputStyle} /> {/* title box (keeps what they typed if there was an error) */}
      </FormField> {/* end of title field */}

      <FormField label="Description" error={errors.description}> {/* description field with its error */}
        <input name="description" defaultValue={state.values?.description} className={inputStyle} /> {/* description box */}
      </FormField> {/* end of description field */}

      <FormField label="Length in days" error={errors.durationDays}> {/* days field with its error */}
        <input name="durationDays" type="number" defaultValue={state.values?.durationDays} className={inputStyle} /> {/* number box for days */}
      </FormField> {/* end of days field */}

      <Button type="submit" disabled={pending}>{pending ? "Creating..." : "Create challenge"}</Button> {/* submit button, says "Creating..." while working */}
    </form> // end of form
  ); // end of what it shows
} // end of ChallengeForm
