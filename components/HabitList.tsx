"use client"; // runs in the browser so the search box and filter work instantly

import { useState } from "react"; // React tool to remember values that change
import type { Habit } from "@/lib/habits"; // the type of a habit
import HabitRow from "./HabitRow"; // one row in the list
import SearchBar from "./SearchBar"; // the search box
import Select from "./Select"; // the category dropdown

interface HabitListProps { // what this component needs
  habits: Habit[]; // all the user's habits
} // end of props

// the list of habits with search and category filter
export default function HabitList({ habits }: HabitListProps) { // the component
  const [search, setSearch] = useState(""); // the search text (starts empty)
  const [category, setCategory] = useState(""); // the chosen category (starts as "all")

  const query = search.trim().toLowerCase(); // search text without extra spaces, in lowercase
  const categories = [...new Set(habits.map((habit) => habit.category.name))]; // each category name once

  const shown = habits.filter( // keep only the habits that match
    (habit) => // for each habit
      habit.name.toLowerCase().includes(query) && // name contains the search text
      (category === "" || habit.category.name === category) // and category matches (or "all")
  ); // end of filter

  return ( // what it shows
    <div> {/* box that holds the list */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row"> {/* search and filter, side by side on bigger screens */}
        <SearchBar value={search} onChange={setSearch} /> {/* search box */}
        <Select value={category} options={categories} placeholder="All categories" onChange={setCategory} /> {/* category dropdown */}
      </div> {/* end of search and filter */}

      <p aria-live="polite" className="mb-4 text-sm text-ink/70"> {/* count line (screen readers announce changes) */}
        Showing {shown.length} of {habits.length} habits {/* like "Showing 3 of 10 habits" */}
      </p> {/* end of count line */}

      {shown.length === 0 && ( // if nothing matches
        <p className="mb-6 text-ink/70"> {/* message */}
          No habits match your search.{" "} {/* text, then a space */}
          <button // the clear button
            type="button" // a normal button (doesn't send a form)
            onClick={() => { // when clicked
              setSearch(""); // empty the search box
              setCategory(""); // reset the category to "all"
            }} // end of click handler
            className="font-semibold text-ink underline hover:no-underline" // looks like a link
          > {/* end of button settings */}
            Clear filters {/* button text */}
          </button> {/* end of button */}
        </p> // end of message
      )} {/* end of "nothing matches" check */}

      {/* one list of rows */}
      {shown.length > 0 && ( // if there are matches
        <ul className="space-y-2"> {/* the list */}
          {shown.map((habit) => ( // one row for each matching habit
            <li key={habit.id}> {/* list item */}
              <HabitRow habit={habit} /> {/* the habit row */}
            </li> // end of item
          ))} {/* end of rows loop */}
        </ul> // end of list
      )} {/* end of matches check */}
    </div> // end of box
  ); // end of what it shows
} // end of HabitList
