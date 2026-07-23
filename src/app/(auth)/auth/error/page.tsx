import { CircleAlert } from "lucide-react";

import { AuthStatusCard } from "@/components/storefront/auth/AuthStatusCard";

export default function AuthErrorPage() {
  return (
    <AuthStatusCard
      icon={CircleAlert}
      title="We could not sign you in"
      description="The link may have expired or the request could not be completed. No account details were disclosed."
      actionHref="/login"
      actionLabel="Try again"
    />
  );
}
