import type { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  error?: string;
  children: ReactNode; // the input itself
}

// shared look for text inputs and selects in every form
export const inputStyle = "w-full rounded-full border-2 border-ink/15 bg-surface px-4 py-2.5 outline-none focus:border-ink";

export default function FormField({ label, error, children }: FormFieldProps) {
  return (
    <div className="mb-5">
      <label className="block font-semibold">
        {label}
        <span className="mt-2 block font-normal">{children}</span>
      </label>
      {error && <p className="mt-2 text-sm font-medium text-error">{error}</p>}
    </div>
  );
}
