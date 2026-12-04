import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description: "What Habit Tracker is and how to use it.",
};

export default function AboutPage() {
  return (
    <div className="max-w-2xl space-y-4 text-ink/80">
      <PageHeader title="About" subtitle="A small app for keeping track of daily habits." />
      <p>Make an account, add the habits you want to build, and tick them off on the Today page. Every day in a row adds to a habit&apos;s streak, and it&apos;s all saved to your account.</p>
      <p>Coaches run challenges, like thirty days of drinking water, and anyone can join one. Admins look after categories and accounts.</p>
      <p>Built for CS4032 Web Programming with Next.js, Prisma and MongoDB.</p>
    </div>
  );
}
