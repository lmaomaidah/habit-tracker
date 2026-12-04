"use client"; // useActionState shows wrong-password and empty-field errors from the server action

import { useActionState } from "react";
import { login } from "@/actions/auth";
import Button from "./Button";
import FormField, { inputStyle } from "./FormField";

interface LoginFormProps {
  callbackUrl: string; // the page to return to after login
}

export default function LoginForm({ callbackUrl }: LoginFormProps) {
  const [state, formAction, pending] = useActionState(login, {});
  const errors = state.errors ?? {};

  return (
    <form action={formAction} noValidate>
      {state.message && <p className="mb-5 rounded-2xl bg-mind p-4 font-semibold">{state.message}</p>}
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      <FormField label="Email" error={errors.email}>
        <input name="email" type="email" autoComplete="email" className={inputStyle} />
      </FormField>

      <FormField label="Password" error={errors.password}>
        <input name="password" type="password" autoComplete="current-password" className={inputStyle} />
      </FormField>

      <Button type="submit" disabled={pending}>{pending ? "Logging in..." : "Log in"}</Button>
    </form>
  );
}
