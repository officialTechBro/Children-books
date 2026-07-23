import { KeyRound } from "lucide-react";

import { AuthStatusCard } from "@/components/storefront/auth/AuthStatusCard";
import { RecoveryForm } from "@/components/storefront/auth/RecoveryForm";

export default function ForgotPasswordPage() {
  return (
    <AuthStatusCard
      icon={KeyRound}
      title="Recover your account"
      description="Enter your account email and we will send a short-lived recovery link."
    >
      <RecoveryForm />
    </AuthStatusCard>
  );
}
