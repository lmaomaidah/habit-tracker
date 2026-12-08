"use client"; // runs in the browser so it can show "email taken" and empty-field errors

import { useActionState } from "react"; // React tool that runs a server function from a form and keeps its result
import { register } from "@/actions/auth"; // the server function that creates an account
import Button from "./Button"; // our styled button
import FormField, { inputStyle } from "./FormField"; // a label + input + error box, and the input look

// the sign-up form
export default function RegisterForm() { // the component
  const [state, formAction, pending] = useActionState(register, {}); // state = server reply, formAction = what the form runs, pending = still working
  const errors = state.errors ?? {}; // the field errors (or none)

  return ( // what it shows
    <form action={formAction} noValidate> {/* the form (noValidate: let our server do the checking) */}
      <FormField label="Name" error={errors.name}> {/* name field with its error */}
        <input name="name" autoComplete="name" className={inputStyle} /> {/* name box (browser can autofill) */}
      </FormField> {/* end of name field */}

      <FormField label="Email" error={errors.email}> {/* email field with its error */}
        <input name="email" type="email" autoComplete="email" className={inputStyle} /> {/* email box */}
      </FormField> {/* end of email field */}

      <FormField label="Password (at least 8 characters)" error={errors.password}> {/* password field with its error */}
        <input name="password" type="password" autoComplete="new-password" className={inputStyle} /> {/* password box (hides the text) */}
      </FormField> {/* end of password field */}

      <Button type="submit" disabled={pending}>{pending ? "Creating account..." : "Create account"}</Button> {/* submit button, changes text while working */}
    </form> // end of form
  ); // end of what it shows
} // end of RegisterForm
