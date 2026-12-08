import Button from "@/components/Button"; // our styled link button
import PageHeader from "@/components/PageHeader"; // the big title at the top of a page

// shown when a page or habit doesn't exist (404)
export default function NotFound() { // the page component
  return ( // what the page shows
    <div> {/* box that holds the page */}
      <PageHeader title="Page not found" subtitle="The page or habit you are looking for does not exist." /> {/* page title */}
      <Button href="/">Go home</Button> {/* button back to the home page */}
    </div> // end of page box
  ); // end of what the page shows
} // end of NotFound
