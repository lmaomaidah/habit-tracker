import LoadingCards from "@/components/LoadingCards"; // grey placeholder boxes shown while loading

// shown while an admin page is loading
export default function Loading() { // the loading component
  return <LoadingCards label="Loading the admin dashboard..." />; // show placeholders with a message for screen readers
} // end of Loading
