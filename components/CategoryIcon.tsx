interface CategoryIconProps {
  color: string; // the category colour name, which also picks the icon
  size?: "md" | "lg";
  bubble?: string; // background class for the circle, frosted white by default
}

// one simple line icon per category, drawn on a 24x24 grid
const paths: Record<string, string[]> = {
  health: ["M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"],
  fitness: ["M13 2 4 14h7l-1 8 9-12h-7l1-8z"],
  learning: ["M12 6c-1.5-1.2-3.5-2-6-2H3v14h3c2.5 0 4.5.8 6 2 1.5-1.2 3.5-2 6-2h3V4h-3c-2.5 0-4.5.8-6 2z", "M12 6v14"],
  mind: ["M12 3c.6 5 4 8.4 9 9-5 .6-8.4 4-9 9-.6-5-4-8.4-9-9 5-.6 8.4-4 9-9z"],
};

const sizes = {
  md: { bubble: "size-12 rounded-2xl", icon: "size-6" },
  lg: { bubble: "size-20 rounded-3xl", icon: "size-10" },
};

export default function CategoryIcon({ color, size = "md", bubble = "bg-surface" }: CategoryIconProps) {
  const shape = sizes[size];
  return (
        <span className={`${shape.bubble} ${bubble} inline-flex shrink-0 items-center justify-center`}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={shape.icon}
      >
        {(paths[color] ?? paths.mind).map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </span>
  );
}
