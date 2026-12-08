"use client"; // runs in the browser so it can show "wrong password" and empty-field errors

import { useActionState } from "react"; // React tool that runs a server function from a form and keeps its result
import { login } from "@/actions/auth"; // the server function that logs in
import Button from "./Button"; // our styled button
import FormField, { inputStyle } from "./FormField"; // a label + input + error box, and the input look

interface LoginFormProps { // what this component needs
  callbackUrl: string; // the page to go back to after login
} // end of props

// the email and password login form
export default function LoginForm({ callbackUrl }: LoginFormProps) { // the component
  const [state, formAction, pending] = useActionState(login, {}); // state = server reply, formAction = what the form runs, pending = still working
  const errors = state.errors ?? {}; // the field errors (or none)

  return ( // what it shows
    <form action={formAction} noValidate> {/* the form (noValidate: let our server do the checking) */}
      {state.message && <p className="mb-5 rounded-2xl bg-mind p-4 font-semibold">{state.message}</p>} {/* message like "Wrong email or password." */}
      <input type="hidden" name="callbackUrl" value={callbackUrl} /> {/* hidden field: the page to go back to */}

      <FormField label="Email" error={errors.email}> {/* email field with its error */}
        <input name="email" type="email" autoComplete="email" className={inputStyle} /> {/* email box (browser can autofill) */}
      </FormField> {/* end of email field */}

      <FormField label="Password" error={errors.password}> {/* password field with its error */}
        <input name="password" type="password" autoComplete="current-password" className={inputStyle} /> {/* password box (hides the text) */}
      </FormField> {/* end of password field */}

      <Button type="submit" disabled={pending}>{pending ? "Logging in..." : "Log in"}</Button> {/* submit button, says "Logging in..." while working */}
    </form> // end of form
  ); // end of what it shows
} // end of LoginForm
