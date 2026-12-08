// picks a rude "personality" based on which habits you ticked today (just for fun)

// one roast for each category colour, plus a title for the person
const roasts: Record<string, { title: string; line: string }> = { // category colour -> roast
  health: { title: "The Hydrated Disappointment", line: "Congrats on drinking water. Your kidneys are the only ones impressed, and even they expected more." }, // mostly health habits
  fitness: { title: "Gym Bro, Zero Gains", line: "You ticked your workout like it's a personality. It isn't. Neither is your gym selfie folder." }, // mostly fitness habits
  learning: { title: "Library Goblin", line: "Reads 10 pages a day and still can't read the room. Truly inspiring." }, // mostly learning habits
  mind: { title: "Professional Overthinker", line: "Meditates daily and is still the most stressful person in every group chat." }, // mostly mind habits
}; // end of roasts

// gives back a title and an insult for today's ticks
export function roastFor(doneColors: string[], total: number) { // doneColors = category colour of each ticked habit, total = how many habits they have
  if (doneColors.length === 0) return { title: "Certified Couch Potato", line: "Zero habits ticked. Even a plastic houseplant has more discipline than you." }; // nothing ticked
  if (doneColors.length === total) return { title: "Insufferable Overachiever", line: "All done? Calm down. Nobody is handing out medals for brushing your teeth." }; // everything ticked

  const counts: Record<string, number> = {}; // how many ticked habits per colour
  for (const color of doneColors) counts[color] = (counts[color] ?? 0) + 1; // count each colour
  const top = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0]; // the colour ticked the most
  return roasts[top] ?? { title: "Mystery Mess", line: "Your habits make no sense and neither do you." }; // its roast (or a backup if the colour is unknown)
} // end of roastFor
