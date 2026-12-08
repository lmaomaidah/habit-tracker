import type { Metadata } from "next"; // the type for page title and description
import Link from "next/link"; // Next.js link that moves between pages without a full reload
import PageHeader from "@/components/PageHeader"; // the big title at the top of a page
import RegisterForm from "@/components/RegisterForm"; // the sign-up form

export const metadata: Metadata = { // the browser tab title and search description
  title: "Sign up", // tab title
  description: "Create an account to start tracking habits.", // search description
}; // end of metadata

// the sign-up page
export default function RegisterPage() { // the page component
  return ( // what the page shows
    <div className="max-w-md"> {/* narrow box that holds the page */}
      <PageHeader title="Sign up" subtitle="Make an account and start your first streak today." /> {/* page title */}
      <RegisterForm /> {/* the sign-up form */}
      <p className="mt-6"> {/* login line */}
        Already have an account? <Link href="/login" className="font-semibold underline">Log in</Link> {/* link to the login page */}
      </p> {/* end of login line */}
    </div> // end of page box
  ); // end of what the page shows
} // end of RegisterPage
