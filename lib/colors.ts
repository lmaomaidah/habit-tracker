// a category's colour name (stored in the database) -> its Tailwind background class (colours are in globals.css)
export const categoryColors: Record<string, string> = {
  health: "bg-health",
  fitness: "bg-fitness",
  learning: "bg-learning",
  mind: "bg-mind",
};

// a soft version of each category colour for list rows, deeper on hover
export const categoryTints: Record<string, string> = {
  health: "bg-health/25 hover:bg-health/40",
  fitness: "bg-fitness/25 hover:bg-fitness/40",
  learning: "bg-learning/25 hover:bg-learning/40",
  mind: "bg-mind/25 hover:bg-mind/40",
};