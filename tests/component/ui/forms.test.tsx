import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { ErrorSummary, FieldError } from "@/components/forms/form-feedback";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";

describe("shadcn form primitives", () => {
  it("supports labels, errors, and sequential keyboard focus", async () => {
    render(
      <form>
        <Label htmlFor="name">Name</Label>
        <Input id="name" aria-describedby="name-error" aria-invalid="true" />
        <FieldError id="name-error">Name is required</FieldError>
        <Checkbox aria-label="Agree" />
        <Textarea aria-label="Notes" />
        <RadioGroup aria-label="Age">
          <div>
            <RadioGroupItem id="age-3" value="3" />
            <Label htmlFor="age-3">3 years</Label>
          </div>
        </RadioGroup>
        <ErrorSummary errors={[{ id: "name", message: "Enter a name" }]} />
      </form>,
    );
    const user = userEvent.setup();
    await user.tab();
    expect(screen.getByLabelText("Name")).toHaveFocus();
    expect(
      screen
        .getAllByRole("alert")
        .map((node) => node.textContent)
        .join(" "),
    ).toContain("Name is required");
    expect(screen.getByRole("radiogroup", { name: "Age" })).toBeInTheDocument();
  });

  it("links the error summary to the invalid control", () => {
    render(
      <>
        <Input id="email" />
        <ErrorSummary errors={[{ id: "email", message: "Enter an email" }]} />
      </>,
    );
    expect(screen.getByRole("link", { name: "Enter an email" })).toHaveAttribute("href", "#email");
  });
});
