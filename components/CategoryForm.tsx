"use client"; // runs in the browser so it can show errors and messages from the server

import { useActionState } from "react"; // React tool that runs a server function from a form and keeps its result
import { createCategory } from "@/actions/admin"; // the server function that adds a category
import Button from "./Button"; // our styled button
import FormField, { inputStyle } from "./FormField"; // a label + input + error box, and the input look

// the form to add a new category (admin page)
export default function CategoryForm() { // the component
  const [state, formAction, pending] = useActionState(createCategory, {}); // state = server reply, formAction = what the form runs, pending = still working
  const errors = state.errors ?? {}; // the field errors (or none)

  return ( // what it shows
    <form action={formAction} noValidate className="max-w-md"> {/* the form (noValidate: let our server do the checking) */}
      {state.message && <p className="mb-5 rounded-2xl bg-health p-4 font-semibold">{state.message}</p>} {/* green success message, if any */}

      <FormField label="Name" error={errors.name}> {/* name field with its error */}
        <input name="name" className={inputStyle} /> {/* name text box */}
      </FormField> {/* end of name field */}

      <FormField label="Colour" error={errors.color}> {/* colour field with its error */}
        <select name="color" defaultValue="" className={inputStyle}> {/* colour dropdown */}
          <option value="">Choose a colour</option> {/* empty first choice */}
          <option value="health">Mint</option> {/* mint green */}
          <option value="fitness">Pink</option> {/* pink */}
          <option value="learning">Lavender</option> {/* lavender */}
          <option value="mind">Blossom</option> {/* soft pink */}
        </select> {/* end of dropdown */}
      </FormField> {/* end of colour field */}

      <Button type="submit" disabled={pending}>{pending ? "Adding..." : "Add category"}</Button> {/* submit button, says "Adding..." while working */}
    </form> // end of form
  ); // end of what it shows
} // end of CategoryForm
