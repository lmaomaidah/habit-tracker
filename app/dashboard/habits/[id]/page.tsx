import type { Metadata } from "next"; // the type for page title and description
import { notFound } from "next/navigation"; // shows the "page not found" screen
import { deleteHabit } from "@/actions/habits"; // the server function that deletes a habit
import Badge from "@/components/Badge"; // a small label (used for the category name)
import Button from "@/components/Button"; // our styled link button
import CategoryIcon from "@/components/CategoryIcon"; // the icon for each category
import WeekDots from "@/components/WeekDots"; // 7 dots showing the weekly goal
import { categoryColors } from "@/lib/colors"; // colour name -> background colour
import { findOwnHabit, toHabit } from "@/lib/habits"; // find own habit, and make it screen-ready
import { requireUser } from "@/lib/session"; // gets the logged-in user, or sends them away

export const metadata: Metadata = { // the browser tab title and search description
  title: "Habit", // tab title
  description: "One habit's streak and weekly goal.", // search description
}; // end of metadata

// the page for one habit
export default async function HabitDetailPage({ params }: PageProps<"/dashboard/habits/[id]">) { // params holds the [id] from the address
  const user = await requireUser(); // must be logged in
  const row = await findOwnHabit((await params).id, user); // find the habit if it's theirs
  if (!row) notFound(); // missing, or someone else's: show "not found"
  const habit = toHabit(row); // add the streak and "done today"

  return ( // what the page shows
    <div className="max-w-2xl"> {/* box that holds the page */}
      <div className={`${categoryColors[habit.category.color]} mb-8 rounded-3xl p-6 text-ink sm:p-10`}> {/* big card in the category's colour */}
        <div className="mb-10 flex items-start justify-between gap-4"> {/* top row: name and icon */}
          <div> {/* left side */}
            <h1 className="mb-3 text-4xl font-extrabold leading-tight tracking-tight">{habit.name}</h1> {/* habit name */}
            <Badge label={habit.category.name} /> {/* category label */}
          </div> {/* end of left side */}
          <CategoryIcon color={habit.category.color} size="lg" /> {/* big category icon */}
        </div> {/* end of top row */}
        <p> {/* the streak line */}
          <span className="text-8xl font-extrabold leading-none">{habit.streak}</span> {/* huge streak number */}
          <span className="ml-3 text-xl text-ink">day streak</span> {/* the words "day streak" */}
        </p> {/* end of streak line */}
      </div> {/* end of card */}
      {habit.description && <p className="mb-2 text-lg">{habit.description}</p>} {/* description, only if there is one */}
      <p className="mb-3 text-lg text-ink/70">Goal: {habit.timesPerWeek} times a week</p> {/* weekly goal */}
      <div className="mb-8"> {/* holder for the dots */}
        <WeekDots days={habit.timesPerWeek} /> {/* 7 dots, some filled for the goal */}
      </div> {/* end of dots holder */}

      <div className="flex flex-wrap gap-3"> {/* row of buttons */}
        <Button href={`/dashboard/habits/${habit.id}/edit`}>Edit</Button> {/* go to the edit page */}
        {/* .bind() fills in the habit id; the server checks ownership again */}
        <form action={deleteHabit.bind(null, habit.id)}> {/* form that deletes this habit */}
          <button className="rounded-full border-2 border-error px-5 py-2 font-semibold text-error hover:bg-error hover:text-paper"> {/* red delete button */}
            Delete habit {/* button text */}
          </button> {/* end of button */}
        </form> {/* end of delete form */}
      </div> {/* end of button row */}
    </div> // end of page box
  ); // end of what the page shows
} // end of HabitDetailPage
