interface BadgeProps { // what this component needs
  label: string; // the text to show
} // end of props

// a small rounded label, like a tag
export default function Badge({ label }: BadgeProps) { // the component
  return ( // what it shows
    <span className="inline-block rounded-full bg-ink/10 px-3 py-1 text-sm font-medium">{label}</span> // rounded pill with the text
  ); // end of what it shows
} // end of Badge
