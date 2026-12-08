// picks a rude "personality" based on which habits you ticked today (just for fun)
import { today } from "./dates"; // today's date as "YYYY-MM-DD" in Pakistan time

type Roast = { title: string; line: string }; // a roast: a rude title and an insult

// several roasts per category colour; a new one is picked on every tick
const roasts: Record<string, Roast[]> = { // category colour -> list of roasts
  health: [ // mostly health habits
    { title: "The Hydrated Disappointment", line: "Congrats on drinking water. Your kidneys are the only ones impressed, and even they expected more." }, // roast 1
    { title: "Fruit-Eating Fraud", line: "One banana and you think you're a wellness influencer. Sit down." }, // roast 2
    { title: "Sir Irfan's Least Favourite", line: "You track water intake but not assignment deadlines. Sir Irfan has noticed. Sir Irfan is not happy." }, // roast 3
    { title: "Sleep Schedule Liar", line: "Ticked 'sleep before midnight' at 2am. We can see the timestamps." }, // roast 4
  ], // end of health roasts
  fitness: [ // mostly fitness habits
    { title: "Gym Bro, Zero Gains", line: "You ticked your workout like it's a personality. It isn't. Neither is your gym selfie folder." }, // roast 1
    { title: "Stair Climber Supreme", line: "Took the stairs once and now you won't shut up about it." }, // roast 2
    { title: "Push-Up Pretender", line: "Three push-ups and a lie down. Sir Irfan does more reps marking your failed quizzes." }, // roast 3
    { title: "Cardio Clown", line: "The only thing you run is out of excuses. Actually, you never run out of those." }, // roast 4
  ], // end of fitness roasts
  learning: [ // mostly learning habits
    { title: "Library Goblin", line: "Reads 10 pages a day and still can't read the room. Truly inspiring." }, // roast 1
    { title: "LeetCode Tourist", line: "Solved one easy problem and updated your LinkedIn headline. Embarrassing." }, // roast 2
    { title: "Sir Irfan's Biggest Regret", line: "Revised class notes? Sir Irfan wrote those notes and he still doesn't think you understood a word." }, // roast 3
    { title: "Vocabulary Victim", line: "Learned 5 new words today and none of them were 'deadline'." }, // roast 4
  ], // end of learning roasts
  mind: [ // mostly mind habits
    { title: "Professional Overthinker", line: "Meditates daily and is still the most stressful person in every group chat." }, // roast 1
    { title: "Journal Dramatist", line: "Three lines in your journal and two of them are about how nobody understands you." }, // roast 2
    { title: "Inner Peace Impostor", line: "Five minutes of breathing and you call yourself zen. Sir Irfan needs more than five minutes to recover from your code." }, // roast 3
    { title: "Phone-Free Fibber", line: "No phone for the first hour? You checked it in the bathroom. We know." }, // roast 4
  ], // end of mind roasts
}; // end of roasts

const nothing: Roast[] = [ // roasts for when nothing is ticked
  { title: "Certified Couch Potato", line: "Zero habits ticked. Even a plastic houseplant has more discipline than you." }, // roast 1
  { title: "Sir Irfan's Cautionary Tale", line: "Sir Irfan uses you as the example of what not to become. Zero ticks proves him right." }, // roast 2
]; // end of nothing roasts

const everything: Roast[] = [ // roasts for when everything is ticked
  { title: "Insufferable Overachiever", line: "All done? Calm down. Nobody is handing out medals for brushing your teeth." }, // roast 1
  { title: "Still Not Getting An A", line: "Every habit ticked and Sir Irfan still wouldn't round your grade up." }, // roast 2
]; // end of everything roasts

// picks one roast from a list; the number makes it change on every tick
function pick(list: Roast[], n: number): Roast { // list = the roasts to choose from, n = how many habits are ticked
  return list[n % list.length]; // go round the list as n grows
} // end of pick

// gives back a title and an insult for today's ticks
export function roastFor(doneColors: string[], total: number): Roast { // doneColors = category colour of each ticked habit, total = how many habits they have
  const n = doneColors.length; // how many habits are ticked
  const day = Number(today().slice(8)); // today's day of the month in Pakistan time (same on server and browser), so the roast changes each day too
  if (n === 0) return pick(nothing, day); // nothing ticked
  if (n === total) return pick(everything, day); // everything ticked

  const counts: Record<string, number> = {}; // how many ticked habits per colour
  for (const color of doneColors) counts[color] = (counts[color] ?? 0) + 1; // count each colour
  const top = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0]; // the colour ticked the most
  return pick(roasts[top] ?? nothing, n + day); // a roast for that colour, a different one on every tick
} // end of roastFor
