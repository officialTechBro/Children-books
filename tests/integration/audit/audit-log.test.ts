import { describe, expect, it } from "vitest";

import { redactAuditValue } from "@/modules/audit";

describe("audit evidence safety", () => {
  it("redacts sensitive nested fields before persistence", () => {
    expect(
      redactAuditValue({
        customer: { email: "parent@example.com", name: "Ada" },
        authorization: "Bearer secret",
        change: { role: "admin" },
      }),
    ).toEqual({
      customer: { email: "[REDACTED]", name: "Ada" },
      authorization: "[REDACTED]",
      change: { role: "admin" },
    });
  });

  it("redacts every item in arrays without dropping safe evidence", () => {
    expect(redactAuditValue([{ token: "secret", action: "role.grant" }])).toEqual([
      { token: "[REDACTED]", action: "role.grant" },
    ]);
  });
});
