import "server-only";

import { redirect } from "next/navigation";

import { requirePermission } from "./dal";
import { AuthorizationError, type AuthorizationUser } from "./types";

export async function requireAdminPage(permission: string): Promise<AuthorizationUser> {
  try {
    return await requirePermission(permission);
  } catch (error) {
    if (error instanceof AuthorizationError && error.code === "FORBIDDEN") {
      redirect("/admin/forbidden");
    }
    throw error;
  }
}
