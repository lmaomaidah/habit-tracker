interface SearchBarProps { // what this component needs
  value: string; // the current search text
  onChange: (value: string) => void; // called every time the text changes
} // end of props

// the search box on the habits page
export default function SearchBar({ value, onChange }: SearchBarProps) { // the component
  return ( // what it shows
    <input // the text box
      type="search" // a search box (has a clear "x" in some browsers)
      placeholder="Search habits" // grey hint text when empty
      aria-label="Search habits" // name for screen readers
      value={value} // show the current text
      onChange={(e) => onChange(e.target.value)} // when typing, pass the new text up
      className="w-full rounded-full border-2 border-ink/15 bg-surface px-4 py-2.5 outline-none focus:border-ink" // full width, rounded, darker border when clicked
    /> // end of text box
  ); // end of what it shows
} // end of SearchBar
