import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { AuditTable } from "@/components/admin/access/AuditTable";

describe("audit viewer", () => {
  it("searches across actor, action, target, and result", async () => {
    const user = userEvent.setup();
    render(<AuditTable />);
    await user.type(screen.getByLabelText("Search audit activity"), "refunds:create");
    expect(screen.getByText("Unknown session")).toBeInTheDocument();
    expect(screen.queryByText("Amaka Okafor")).not.toBeInTheDocument();
  });

  it("displays denied evidence and a human-readable reason", () => {
    render(<AuditTable />);
    expect(screen.getByText("Denied")).toBeInTheDocument();
    expect(screen.getByText("Recent authentication required")).toBeInTheDocument();
  });

  it("does not render secrets or raw network data in the fixture-backed view", () => {
    const { container } = render(<AuditTable />);
    expect(container.textContent).not.toMatch(/password|authorization:|cookie:/i);
  });
});
