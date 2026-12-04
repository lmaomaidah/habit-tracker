import type { Metadata } from "next";
import Link from "next/link";
import { githubLogin } from "@/actions/auth";
import LoginForm from "@/components/LoginForm";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to check off your habits.",
};

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { callbackUrl } = await searchParams; // set by the proxy when it sent you here
  const back = typeof callbackUrl === "string" ? callbackUrl : "";

  return (
    <div className="max-w-md">
      <PageHeader title="Log in" subtitle="Welcome back. Your streaks are waiting." />
      <LoginForm callbackUrl={back} />

      <form action={githubLogin} className="mt-6">
        <input type="hidden" name="callbackUrl" value={back} />
        <button className="w-full rounded-full border-2 border-ink px-5 py-2.5 font-semibold hover:bg-ink hover:text-paper">
          Log in with GitHub
        </button>
      </form>

      <p className="mt-6">
        No account yet? <Link href="/register" className="font-semibold underline">Sign up</Link>
      </p>
    </div>
  );
}
