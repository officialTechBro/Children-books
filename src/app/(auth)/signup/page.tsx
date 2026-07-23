import { AuthShell } from "@/components/storefront/auth/AuthShell";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create an account | ChildrenBooks",
  description: "Create your ChildrenBooks account to save favourites and track every order.",
};

export default function SignupPage() {
  return <AuthShell mode="signup" />;
}
