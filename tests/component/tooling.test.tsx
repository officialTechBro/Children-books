import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

describe("component test tooling", () => {
  it("runs Testing Library with axe and custom matchers", async () => {
    const { container, getByRole } = render(
      <main>
        <h1>Little Minds Learning Store</h1>
      </main>,
    );

    expect(getByRole("heading", { level: 1 })).toBeInTheDocument();
    const accessibilityResult = await axe(container);
    expect(accessibilityResult.violations).toHaveLength(0);
  });
});
