interface SelectProps { // what this component needs
  value: string; // the chosen option
  options: string[]; // the choices
  placeholder: string; // the first, empty choice (like "All categories")
  onChange: (value: string) => void; // called when a new choice is picked
} // end of props

// a dropdown list
export default function Select({ value, options, placeholder, onChange }: SelectProps) { // the component
  return ( // what it shows
    <select // the dropdown
      value={value} // show the chosen option
      aria-label={placeholder} // name for screen readers
      onChange={(e) => onChange(e.target.value)} // when changed, pass the new choice up
      className="w-full rounded-full border-2 border-ink/15 bg-surface px-4 py-2.5 outline-none focus:border-ink" // full width, rounded, darker border when clicked
    > {/* end of dropdown settings */}
      <option value="">{placeholder}</option> {/* the empty "all" choice */}
      {options.map((option) => ( // one choice for each option
        <option key={option} value={option}>{option}</option> // the choice
      ))} {/* end of choices loop */}
    </select> // end of dropdown
  ); // end of what it shows
} // end of Select
