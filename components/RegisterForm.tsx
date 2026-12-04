"use client"; // useActionState shows duplicate-email and empty-field errors from the server action

import { useActionState } from "react";
import { register } from "@/actions/auth";
import Button from "./Button";
import FormField, { inputStyle } from "./FormField";

export default function RegisterForm() {
  const [state, formAction, pending] = useActionState(register, {});
  const errors = state.errors ?? {};

  return (
    <form action={formAction} noValidate>
      <FormField label="Name" error={errors.name}>
        <input name="name" autoComplete="name" className={inputStyle} />
      </FormField>

      <FormField label="Email" error={errors.email}>
        <input name="email" type="email" autoComplete="email" className={inputStyle} />
      </FormField>

      <FormField label="Password (at least 8 characters)" error={errors.password}>
        <input name="password" type="password" autoComplete="new-password" className={inputStyle} />
      </FormField>

      <Button type="submit" disabled={pending}>{pending ? "Creating account..." : "Create account"}</Button>
    </form>
  );
}
