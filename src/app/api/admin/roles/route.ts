import { z } from "zod";

import { changeUserRole } from "@/modules/authorization/admin-service";

import { parseAdminInput, withAdminPermission } from "../_security";

const changeRoleSchema = z.object({
  targetUserId: z.uuid(),
  roleKey: z.string().trim().min(1).max(80),
  action: z.enum(["grant", "revoke"]),
  reason: z.string().trim().min(8).max(500),
  expectedUserVersion: z.number().int().positive(),
});

export const POST = withAdminPermission("roles:manage", async (request) => {
  const input = await parseAdminInput(request, changeRoleSchema);
  await changeUserRole(input);
  return Response.json({ success: true });
});
