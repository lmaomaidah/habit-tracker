"use client"; // needs useState for the search box and filter

import { useState } from "react";
import type { Habit } from "@/lib/habits";
import HabitRow from "./HabitRow";
import SearchBar from "./SearchBar";
import Select from "./Select";

interface HabitListProps {
  habits: Habit[];
}

export default function HabitList({ habits }: HabitListProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const query = search.trim().toLowerCase(); // ignore spaces around the search text
  const categories = [...new Set(habits.map((habit) => habit.category.name))]; // each category once

  const shown = habits.filter(
    (habit) =>
      habit.name.toLowerCase().includes(query) &&
      (category === "" || habit.category.name === category)
  );

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <SearchBar value={search} onChange={setSearch} />
        <Select value={category} options={categories} placeholder="All categories" onChange={setCategory} />
      </div>

      <p aria-live="polite" className="mb-4 text-sm text-ink/70">
        Showing {shown.length} of {habits.length} habits
      </p>

      {shown.length === 0 && (
        <p className="mb-6 text-ink/70">
          No habits match your search.{" "}
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("");
            }}
            className="font-semibold text-ink underline hover:no-underline"
          >
            Clear filters
          </button>
        </p>
      )}

      {/* one list with thin dividers between rows, instead of a grid of separate cards */}
      {shown.length > 0 && (
        <ul className="divide-y divide-ink/10 overflow-hidden rounded-2xl bg-surface">
          {shown.map((habit) => (
            <li key={habit.id}>
              <HabitRow habit={habit} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}