import type { Metadata } from "next";
import { deleteCategory } from "@/actions/admin";
import AdminNav from "@/components/AdminNav";
import CategoryForm from "@/components/CategoryForm";
import PageHeader from "@/components/PageHeader";
import { categoryColors } from "@/lib/colors";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Categories",
  description: "Add and remove habit categories.",
};

export default async function AdminCategoriesPage() {
  await requireUser(["ADMIN"]);
  const categories = await prisma.category.findMany({
    select: { id: true, name: true, color: true, _count: { select: { habits: true } } },
    orderBy: { name: "asc" },
  });

  return (
    <div>
      <PageHeader title="Categories" subtitle="Users pick one of these for every habit." />
      <AdminNav current="categories" />

      <div className="grid gap-10 lg:grid-cols-2">
        <ul className="space-y-2">
          {categories.map((category) => (
            <li key={category.id} className={`${categoryColors[category.color]} flex items-center justify-between gap-3 rounded-2xl p-4`}>
              <span className="font-bold">{category.name}</span>
              {/* a category in use can't be deleted (the server action checks too) */}
              {category._count.habits > 0 ? (
                <span className="text-sm">{category._count.habits} habits</span>
              ) : (
                <form action={deleteCategory.bind(null, category.id)}>
                  <button className="text-sm font-semibold underline">Delete</button>
                </form>
              )}
            </li>
          ))}
        </ul>
        <section>
          <h2 className="mb-4 text-2xl font-bold">New category</h2>
          <CategoryForm />
        </section>
      </div>
    </div>
  );
}
