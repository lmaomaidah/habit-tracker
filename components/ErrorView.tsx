"use client"; // error screens must run in the browser (they get a "try again" function)

import PageHeader from "./PageHeader"; // the big title at the top of a page

interface ErrorViewProps { // what this component needs
  reset: () => void; // tries to load the broken page again
} // end of props

// a friendly error message; the real error stays in the server log, never shown to users
export default function ErrorView({ reset }: ErrorViewProps) { // the component
  return ( // what it shows
    <div> {/* box that holds the screen */}
      <PageHeader title="Something went wrong" subtitle="We couldn't load this page. Please try again in a moment." /> {/* error title */}
      <button // the try again button
        onClick={reset} // when clicked, try loading the page again
        className="rounded-full bg-ink px-5 py-2.5 font-semibold text-paper hover:bg-learning hover:text-ink" // dark pill button
      > {/* end of button settings */}
        Try again {/* button text */}
      </button> {/* end of button */}
    </div> // end of box
  ); // end of what it shows
} // end of ErrorView
