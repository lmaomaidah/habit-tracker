import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import RegisterForm from "@/components/RegisterForm";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create an account to start tracking habits.",
};

export default function RegisterPage() {
  return (
    <div className="max-w-md">
      <PageHeader title="Sign up" subtitle="Make an account and start your first streak today." />
      <RegisterForm />
      <p className="mt-6">
        Already have an account? <Link href="/login" className="font-semibold underline">Log in</Link>
      </p>
    </div>
  );
}
