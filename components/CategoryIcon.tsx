interface CategoryIconProps { // what this component needs
  color: string; // the category's colour name, which also picks the icon
  size?: "md" | "lg"; // medium or large
  bubble?: string; // background colour of the circle behind the icon
} // end of props

// one simple line drawing for each category (drawn on a 24x24 grid)
const paths: Record<string, string[]> = { // category -> drawing lines
  health: ["M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"], // a water drop
  fitness: ["M13 2 4 14h7l-1 8 9-12h-7l1-8z"], // a lightning bolt
  learning: ["M12 6c-1.5-1.2-3.5-2-6-2H3v14h3c2.5 0 4.5.8 6 2 1.5-1.2 3.5-2 6-2h3V4h-3c-2.5 0-4.5.8-6 2z", "M12 6v14"], // an open book
  mind: ["M12 3c.6 5 4 8.4 9 9-5 .6-8.4 4-9 9-.6-5-4-8.4-9-9 5-.6 8.4-4 9-9z"], // a sparkle
}; // end of paths

const sizes = { // the two sizes
  md: { bubble: "size-12 rounded-2xl", icon: "size-6" }, // medium: 48px box, 24px icon
  lg: { bubble: "size-20 rounded-3xl", icon: "size-10" }, // large: 80px box, 40px icon
}; // end of sizes

// shows a category's icon inside a rounded box
export default function CategoryIcon({ color, size = "md", bubble = "bg-surface" }: CategoryIconProps) { // the component
  const shape = sizes[size]; // pick the size classes
  return ( // what it shows
    <span className={`${shape.bubble} ${bubble} inline-flex shrink-0 items-center justify-center`}> {/* the rounded box, icon centred */}
      <svg // the icon drawing
        viewBox="0 0 24 24" // drawing area is 24x24
        fill="none" // shapes are not filled in
        stroke="currentColor" // lines use the text colour
        strokeWidth={2} // line thickness
        strokeLinecap="round" // round line ends
        strokeLinejoin="round" // round corners
        aria-hidden="true" // screen readers skip it (it's just decoration)
        className={shape.icon} // icon size
      > {/* end of drawing settings */}
        {(paths[color] ?? paths.mind).map((d) => ( // draw each line of this category's icon (sparkle if unknown)
          <path key={d} d={d} /> // one line of the drawing
        ))} {/* end of lines loop */}
      </svg> {/* end of drawing */}
    </span> // end of box
  ); // end of what it shows
} // end of CategoryIcon
