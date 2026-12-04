import type { Metadata } from "next";
import Button from "@/components/Button";
import HabitList from "@/components/HabitList";
import PageHeader from "@/components/PageHeader";
import { findHabits, toHabit } from "@/lib/habits";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "My habits",
  description: "Search and filter your habits by category.",
};

export default async function HabitsPage() {
  const user = await requireUser();
  const habits = (await findHabits(user.id)).map(toHabit); // only this user's habits

  return (
    <div>
      <PageHeader title="My habits" subtitle="Search by name or filter by category." />
      <div className="mb-6">
        <Button href="/dashboard/habits/new">Add a habit</Button>
      </div>
      <HabitList habits={habits} />
    </div>
  );
}
