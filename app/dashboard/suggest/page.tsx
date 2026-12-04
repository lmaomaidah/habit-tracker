import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SuggestForm from "@/components/SuggestForm";

export const metadata: Metadata = {
  title: "Habit ideas",
  description: "Describe a goal and get habit suggestions from AI.",
};

export default function SuggestPage() {
  return (
    <div>
      <PageHeader title="Habit ideas" subtitle="Tell us your goal and AI suggests three small habits. Add the ones you like." />
      <SuggestForm />
    </div>
  );
}
