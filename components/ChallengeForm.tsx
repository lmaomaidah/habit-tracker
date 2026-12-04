"use client"; // useActionState shows the server action's errors and success message

import { useActionState } from "react";
import { createChallenge } from "@/actions/challenges";
import Button from "./Button";
import FormField, { inputStyle } from "./FormField";

export default function ChallengeForm() {
  const [state, formAction, pending] = useActionState(createChallenge, {});
  const errors = state.errors ?? {};

  return (
    <form action={formAction} noValidate className="max-w-md">
      {state.message && <p className="mb-5 rounded-2xl bg-health p-4 font-semibold">{state.message}</p>}

      <FormField label="Title" error={errors.title}>
        <input name="title" defaultValue={state.values?.title} className={inputStyle} />
      </FormField>

      <FormField label="Description" error={errors.description}>
        <input name="description" defaultValue={state.values?.description} className={inputStyle} />
      </FormField>

      <FormField label="Length in days" error={errors.durationDays}>
        <input name="durationDays" type="number" defaultValue={state.values?.durationDays} className={inputStyle} />
      </FormField>

      <Button type="submit" disabled={pending}>{pending ? "Creating..." : "Create challenge"}</Button>
    </form>
  );
}
