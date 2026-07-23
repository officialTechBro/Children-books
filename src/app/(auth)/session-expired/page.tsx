import { ClockAlert } from "lucide-react";

import { AuthStatusCard } from "@/components/storefront/auth/AuthStatusCard";

export default function SessionExpiredPage() {
  return (
    <AuthStatusCard
      icon={ClockAlert}
      title="Your session has ended"
      description="For your security, please log in again. Your saved basket remains available."
      actionHref="/login"
      actionLabel="Log in again"
    />
  );
}
