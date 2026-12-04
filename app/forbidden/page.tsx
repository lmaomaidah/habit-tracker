import type { Metadata } from "next";
import Button from "@/components/Button";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "No access",
  description: "You don't have permission to open this page.",
};

// the proxy and requireUser() send users here when their role can't open a page (403)
export default function ForbiddenPage() {
  return (
    <div>
      <PageHeader title="403: No access" subtitle="Your account doesn't have permission to open that page." />
      <Button href="/">Go home</Button>
    </div>
  );
}
