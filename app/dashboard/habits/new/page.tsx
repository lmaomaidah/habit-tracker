import type { Metadata } from "next";
import { createHabit } from "@/actions/habits";
import HabitForm from "@/components/HabitForm";
import PageHeader from "@/components/PageHeader";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Add habit",
  description: "Add a new habit to track.",
};

export default async function NewHabitPage() {
  const categories = await prisma.category.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } });

  return (
    <div>
      <PageHeader title="Add a habit" subtitle="Give it a name, a category and a weekly goal." />
      <HabitForm categories={categories} action={createHabit} submitLabel="Add habit" />
    </div>
  );
}
