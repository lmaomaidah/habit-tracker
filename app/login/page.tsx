import type { Metadata } from "next"; // the type for page title and description
import Link from "next/link"; // Next.js link that moves between pages without a full reload
import { githubLogin } from "@/actions/auth"; // the server function that starts GitHub login
import LoginForm from "@/components/LoginForm"; // the email/password login form
import PageHeader from "@/components/PageHeader"; // the big title at the top of a page

export const metadata: Metadata = { // the browser tab title and search description
  title: "Log in", // tab title
  description: "Log in to check off your habits.", // search description
}; // end of metadata

// the login page
export default async function LoginPage({ searchParams }: PageProps<"/login">) { // searchParams = the ?... part of the address
  const { callbackUrl } = await searchParams; // the page they wanted before (set by the proxy)
  const back = typeof callbackUrl === "string" ? callbackUrl : ""; // use it if it's text, otherwise empty

  return ( // what the page shows
    <div className="max-w-md"> {/* narrow box that holds the page */}
      <PageHeader title="Log in" subtitle="Welcome back. Your streaks are waiting." /> {/* page title */}
      <LoginForm callbackUrl={back} /> {/* email and password form */}

      <form action={githubLogin} className="mt-6"> {/* form for GitHub login */}
        <input type="hidden" name="callbackUrl" value={back} /> {/* hidden field: the page to return to */}
        <button className="w-full rounded-full border-2 border-ink px-5 py-2.5 font-semibold hover:bg-ink hover:text-paper"> {/* GitHub button */}
          Log in with GitHub {/* button text */}
        </button> {/* end of button */}
      </form> {/* end of GitHub form */}

      <p className="mt-6"> {/* sign-up line */}
        No account yet? <Link href="/register" className="font-semibold underline">Sign up</Link> {/* link to the sign-up page */}
      </p> {/* end of sign-up line */}
    </div> // end of page box
  ); // end of what the page shows
} // end of LoginPage
