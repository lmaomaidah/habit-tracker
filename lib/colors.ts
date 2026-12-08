// maps a category's colour name (saved in the database) to a background colour class
export const categoryColors: Record<string, string> = { // colour name -> CSS class
  health: "bg-health", // health colour
  fitness: "bg-fitness", // fitness colour
  learning: "bg-learning", // learning colour
  mind: "bg-mind", // mind colour
}; // end of categoryColors

// a lighter version of each colour for list rows, a bit darker when the mouse is over it
export const categoryTints: Record<string, string> = { // colour name -> light CSS class
  health: "bg-health/25 hover:bg-health/40", // light health colour
  fitness: "bg-fitness/25 hover:bg-fitness/40", // light fitness colour
  learning: "bg-learning/25 hover:bg-learning/40", // light learning colour
  mind: "bg-mind/25 hover:bg-mind/40", // light mind colour
}; // end of categoryTints
