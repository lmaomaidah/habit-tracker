import type { ReactNode } from "react"; // the type for anything React can show

interface FormFieldProps { // what this component needs
  label: string; // the text above the input
  error?: string; // error message to show under it, if any
  children: ReactNode; // the input itself
} // end of props

// shared look for text boxes and dropdowns in every form
export const inputStyle = "w-full rounded-full border-2 border-ink/15 bg-surface px-4 py-2.5 outline-none focus:border-ink"; // full width, rounded, darker border when clicked

// wraps an input with its label and error message
export default function FormField({ label, error, children }: FormFieldProps) { // the component
  return ( // what it shows
    <div className="mb-5"> {/* box with space below */}
      <label className="block font-semibold"> {/* the label (clicking it focuses the input) */}
        {label} {/* label text */}
        <span className="mt-2 block font-normal">{children}</span> {/* the input, under the label */}
      </label> {/* end of label */}
      {error && <p className="mt-2 text-sm font-medium text-error">{error}</p>} {/* red error text, if any */}
    </div> // end of box
  ); // end of what it shows
} // end of FormField
