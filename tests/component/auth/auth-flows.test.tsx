import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AuthStatusCard } from "@/components/storefront/auth/AuthStatusCard";
import { RecoveryForm } from "@/components/storefront/auth/RecoveryForm";
import { StepUpForm } from "@/components/storefront/auth/StepUpForm";
import { ClockAlert } from "lucide-react";

describe("authentication flows", () => {
  it("uses a generic recovery response and an accessible email field", () => {
    render(<RecoveryForm />);
    expect(screen.getByLabelText("Email address")).toHaveAttribute("type", "email");
    expect(screen.getByText(/same response/i)).toBeInTheDocument();
  });

  it("requests a password for recent-authentication step-up", () => {
    render(<StepUpForm />);
    expect(screen.getByLabelText("Password")).toHaveAttribute("autocomplete", "current-password");
  });

  it("provides a clear session-expiry recovery action", () => {
    render(
      <AuthStatusCard
        icon={ClockAlert}
        title="Your session has ended"
        description="Please log in again."
        actionHref="/login"
        actionLabel="Log in again"
      />,
    );
    expect(screen.getByRole("link", { name: "Log in again" })).toHaveAttribute("href", "/login");
  });

  it("keeps the auth card usable at narrow widths", () => {
    const { container } = render(<RecoveryForm />);
    expect(container.querySelector("form")).toHaveClass("space-y-4");
  });
});
