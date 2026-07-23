import { render, screen } from "@testing-library/react";
import { vi, describe, expect, it } from "vitest";

import { AdminShell } from "@/components/admin/shell/AdminShell";

vi.mock("next/navigation", () => ({ usePathname: () => "/admin/audit" }));

describe("permission-aware administration", () => {
  const user = {
    name: "Amaka Okafor",
    email: "amaka.admin@childrenbooks.test",
    roles: ["super-admin"],
  };

  it("shows only navigation entries granted to the actor", () => {
    render(
      <AdminShell permissions={["dashboard:view", "audit:view"]} user={user}>
        <p>Protected content</p>
      </AdminShell>,
    );
    expect(screen.getAllByRole("link", { name: "Audit activity" }).length).toBeGreaterThan(0);
    expect(screen.queryByRole("link", { name: "Access control" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Products" })).not.toBeInTheDocument();
  });

  it("marks the current authorized destination", () => {
    render(
      <AdminShell permissions={["dashboard:view", "audit:view"]} user={user}>
        <p>Protected content</p>
      </AdminShell>,
    );
    expect(screen.getAllByRole("link", { name: "Audit activity" })[0]).toHaveAttribute(
      "aria-current",
      "page",
    );
  });
});
