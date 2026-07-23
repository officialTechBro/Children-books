import { MailCheck } from "lucide-react";

import { AuthStatusCard } from "@/components/storefront/auth/AuthStatusCard";

export default function VerifyPage() {
  return (
    <AuthStatusCard
      icon={MailCheck}
      title="Check your inbox"
      description="If the address can receive an account email, a time-limited verification link is on its way."
      actionHref="/login"
      actionLabel="Return to login"
    />
  );
}
