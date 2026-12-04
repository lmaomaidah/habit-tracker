"use client"; // error screens must be client components (they get a reset function to try again)

import PageHeader from "./PageHeader";

interface ErrorViewProps {
  reset: () => void; // re-renders the page that failed
}

// a friendly message only; the real error stays in the server log, never shown to users
export default function ErrorView({ reset }: ErrorViewProps) {
  return (
    <div>
      <PageHeader title="Something went wrong" subtitle="We couldn't load this page. Please try again in a moment." />
      <button
        onClick={reset}
        className="rounded-full bg-ink px-5 py-2.5 font-semibold text-paper hover:bg-learning hover:text-ink"
      >
        Try again
      </button>
    </div>
  );
}
