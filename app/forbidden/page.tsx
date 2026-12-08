import type { Metadata } from "next"; // the type for page title and description
import Button from "@/components/Button"; // our styled link button
import PageHeader from "@/components/PageHeader"; // the big title at the top of a page

export const metadata: Metadata = { // the browser tab title and search description
  title: "No access", // tab title
  description: "You don't have permission to open this page.", // search description
}; // end of metadata

// users are sent here when their role isn't allowed to open a page (403)
export default function ForbiddenPage() { // the page component
  return ( // what the page shows
    <div> {/* box that holds the page */}
      <PageHeader title="403: No access" subtitle="Your account doesn't have permission to open that page." /> {/* page title */}
      <Button href="/">Go home</Button> {/* button back to the home page */}
    </div> // end of page box
  ); // end of what the page shows
} // end of ForbiddenPage
