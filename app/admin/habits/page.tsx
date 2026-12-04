import type { Metadata } from "next";
import { deleteHabit } from "@/actions/habits";
import AdminNav from "@/components/AdminNav";
import PageHeader from "@/components/PageHeader";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "All habits",
  description: "Every user's habits, for moderation.",
};

export default async function AdminHabitsPage() {
  await requireUser(["ADMIN"]);
  const habits = await prisma.habit.findMany({
    select: { id: true, name: true, user: { select: { name: true, email: true } }, category: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <PageHeader title="All habits" subtitle={`${habits.length} habits across every account.`} />
      <AdminNav current="habits" />

      <ul className="space-y-2">
        {habits.map((habit) => (
          <li key={habit.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-surface p-4">
            <div>
              <p className="font-bold">{habit.name}</p>
              <p className="text-sm text-ink/70">{habit.category.name}, by {habit.user.name} ({habit.user.email})</p>
            </div>
            <form action={deleteHabit.bind(null, habit.id)}>
              <button className="text-sm font-semibold text-error underline">Delete</button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
