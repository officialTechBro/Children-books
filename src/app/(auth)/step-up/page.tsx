import { ShieldCheck } from "lucide-react";

import { AuthStatusCard } from "@/components/storefront/auth/AuthStatusCard";
import { StepUpForm } from "@/components/storefront/auth/StepUpForm";

export default function StepUpPage() {
  return (
    <AuthStatusCard
      icon={ShieldCheck}
      title="Confirm it is you"
      description="This sensitive action needs a recent identity check. Your current session stays protected."
    >
      <StepUpForm />
    </AuthStatusCard>
  );
}
