import { AuthShell } from "@/components/storefront/auth/AuthShell";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log in | ChildrenBooks",
  description: "Log in to save favourites, track orders, and shop faster with ChildrenBooks.",
};

export default function LoginPage() {
  return <AuthShell mode="login" />;
}
