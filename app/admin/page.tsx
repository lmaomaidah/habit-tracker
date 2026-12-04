import type { Metadata } from "next";
import { setRole } from "@/actions/admin";
import AdminNav from "@/components/AdminNav";
import PageHeader from "@/components/PageHeader";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Admin",
  description: "Manage users and their roles.",
};

export default async function AdminPage() {
  const admin = await requireUser(["ADMIN"]); // the proxy checked already; check again here
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, _count: { select: { habits: true } } },
    orderBy: { createdAt: "asc" },
  });

  return (
    <div>
      <PageHeader title="Admin" subtitle={`${users.length} accounts. Change a role and press Save.`} />
      <AdminNav current="users" />

      <ul className="space-y-2">
        {users.map((user) => (
          <li key={user.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-surface p-4">
            <div>
              <p className="font-bold">{user.name}</p>
              <p className="text-sm text-ink/70">{user.email}, {user._count.habits} habits</p>
            </div>
            {user.id === admin.id ? (
              <span className="font-semibold">ADMIN (you)</span>
            ) : (
              <form action={setRole.bind(null, user.id)} className="flex gap-2">
                <select name="role" defaultValue={user.role} aria-label={`Role for ${user.name}`} className="rounded-full border-2 border-ink/15 bg-paper px-3 py-1.5">
                  <option value="USER">USER</option>
                  <option value="COACH">COACH</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
                <button className="rounded-full bg-ink px-4 py-1.5 font-semibold text-paper">Save</button>
              </form>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
