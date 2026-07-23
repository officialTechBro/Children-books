import type { Metadata } from "next";

import { AuthShell } from "@/components/storefront/auth/AuthShell";

export const metadata: Metadata = {
  title: "Create an account | ChildrenBooks",
  description: "Create a ChildrenBooks account for simpler learning-resource shopping.",
};

export default function RegisterPage() {
  return <AuthShell mode="signup" />;
}
