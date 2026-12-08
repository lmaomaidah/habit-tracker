interface PageHeaderProps { // what this component needs
  title: string; // the big title
  subtitle: string; // the smaller line under it
} // end of props

// the big title and subtitle at the top of a page
export default function PageHeader({ title, subtitle }: PageHeaderProps) { // the component
  return ( // what it shows
    <div className="mb-8 max-w-2xl"> {/* box with space below */}
      <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{title}</h1> {/* big bold title */}
      <p className="mt-3 text-lg text-ink/70">{subtitle}</p> {/* softer subtitle */}
    </div> // end of box
  ); // end of what it shows
} // end of PageHeader
