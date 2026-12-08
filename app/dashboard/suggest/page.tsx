import type { Metadata } from "next"; // the type for page title and description
import PageHeader from "@/components/PageHeader"; // the big title at the top of a page
import SuggestForm from "@/components/SuggestForm"; // the AI habit ideas form

export const metadata: Metadata = { // the browser tab title and search description
  title: "Habit ideas", // tab title
  description: "Describe a goal and get habit suggestions from AI.", // search description
}; // end of metadata

// the AI habit ideas page
export default function SuggestPage() { // the page component
  return ( // what the page shows
    <div> {/* box that holds the page */}
      <PageHeader title="Habit ideas" subtitle="Tell us your goal and AI suggests three small habits. Add the ones you like." /> {/* page title */}
      <SuggestForm /> {/* the form that asks the AI */}
    </div> // end of page box
  ); // end of what the page shows
} // end of SuggestPage
