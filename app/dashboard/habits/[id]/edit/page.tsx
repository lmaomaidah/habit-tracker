import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { updateHabit } from "@/actions/habits";
import HabitForm from "@/components/HabitForm";
import PageHeader from "@/components/PageHeader";
import { findOwnHabit } from "@/lib/habits";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Edit habit",
  description: "Change a habit's name, category or weekly goal.",
};

export default async function EditHabitPage({ params }: PageProps<"/dashboard/habits/[id]/edit">) {
  const user = await requireUser();
  const habit = await findOwnHabit((await params).id, user);
  if (!habit) notFound();
  const categories = await prisma.category.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } });

  return (
    <div>
      <PageHeader title="Edit habit" subtitle={habit.name} />
      <HabitForm categories={categories} action={updateHabit.bind(null, habit.id)} habit={habit} submitLabel="Save changes" />
    </div>
  );
}
