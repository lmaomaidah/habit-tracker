"use client"; // useActionState shows the server action's errors and success message

import { useActionState } from "react";
import { createCategory } from "@/actions/admin";
import Button from "./Button";
import FormField, { inputStyle } from "./FormField";

export default function CategoryForm() {
  const [state, formAction, pending] = useActionState(createCategory, {});
  const errors = state.errors ?? {};

  return (
    <form action={formAction} noValidate className="max-w-md">
      {state.message && <p className="mb-5 rounded-2xl bg-health p-4 font-semibold">{state.message}</p>}

      <FormField label="Name" error={errors.name}>
        <input name="name" className={inputStyle} />
      </FormField>

      <FormField label="Colour" error={errors.color}>
        <select name="color" defaultValue="" className={inputStyle}>
          <option value="">Choose a colour</option>
          <option value="health">Mint</option>
          <option value="fitness">Pink</option>
          <option value="learning">Lavender</option>
          <option value="mind">Blossom</option>
        </select>
      </FormField>

      <Button type="submit" disabled={pending}>{pending ? "Adding..." : "Add category"}</Button>
    </form>
  );
}
