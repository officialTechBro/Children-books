import { readFile } from "node:fs/promises";

import { describe, expect, it } from "vitest";

describe("admin security boundaries", () => {
  it("keeps definitive authorization in the DAL, not proxy", async () => {
    const proxy = await readFile("src/proxy.ts", "utf8");
    const dal = await readFile("src/modules/authorization/dal.ts", "utf8");
    expect(proxy).not.toContain("requirePermission(");
    expect(dal).toContain("export async function requirePermission");
  });

  it("provides one reusable guard for every admin route handler", async () => {
    const guards = await readFile("src/modules/authorization/guards.ts", "utf8");
    expect(guards).toContain("withAdminPermission");
    expect(guards).toContain("writeAuditEvent");
    expect(guards).toContain("parseAdminInput");
  });
});
