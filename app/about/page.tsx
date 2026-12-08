import type { Metadata } from "next"; // the type for page title and description
import PageHeader from "@/components/PageHeader"; // the big title at the top of a page

export const metadata: Metadata = { // the browser tab title and search description
  title: "About", // tab title
  description: "What Habit Tracker is and how to use it.", // search description
}; // end of metadata

// the About page
export default function AboutPage() { // the page component
  return ( // what the page shows
    <div className="max-w-2xl space-y-4 text-ink/80"> {/* box that holds the page, with space between paragraphs */}
      <PageHeader title="About" subtitle="A small app for keeping track of daily habits." /> {/* page title */}
      <p>Make an account, add the habits you want to build, and tick them off on the Today page. Every day in a row adds to a habit&apos;s streak, and it&apos;s all saved to your account.</p> {/* how to use the app */}
      <p>Coaches run challenges, like thirty days of drinking water, and anyone can join one. Admins look after categories and accounts.</p> {/* what coaches and admins do */}
      <p>Built for CS4032 Web Programming with Next.js, Prisma and MongoDB.</p> {/* what we built it with */}
    </div> // end of page box
  ); // end of what the page shows
} // end of AboutPage
