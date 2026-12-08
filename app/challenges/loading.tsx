import LoadingCards from "@/components/LoadingCards"; // grey placeholder boxes shown while loading

// shown while a challenges page is loading
export default function Loading() { // the loading component
  return <LoadingCards label="Loading challenges..." />; // show placeholders with a message for screen readers
} // end of Loading
