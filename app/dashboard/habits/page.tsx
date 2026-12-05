import type { Metadata } from "next";
import Button from "@/components/Button";
import HabitCharts from "@/components/HabitCharts";
import HabitList from "@/components/HabitList";
import PageHeader from "@/components/PageHeader";
import { findHabits, toHabit } from "@/lib/habits";
import { requireUser } from "@/lib/session";
import { weekStats } from "@/lib/stats";

export const metadata: Metadata = {
  title: "My habits",
  description: "Your week at a glance, and every habit you track.",
};

export default async function HabitsPage() {
  const user = await requireUser();
  const rows = await findHabits(user.id); // only this user's habits
  const habits = rows.map(toHabit);

  return (
    <div>
      <PageHeader title="My habits" subtitle="Your last 7 days at a glance, and everything you track." />
      {habits.length > 0 && <HabitCharts stats={weekStats(rows)} />}
      <div className="mb-6">
        <Button href="/dashboard/habits/new">Add a habit</Button>
      </div>
      <HabitList habits={habits} />
    </div>
  );
}