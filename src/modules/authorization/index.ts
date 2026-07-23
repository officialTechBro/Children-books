export {
  requireOwnership,
  requirePermission,
  requireRecentAuthentication,
  requireUser,
} from "./dal";
export { AuthorizationError } from "./types";
export { requireAdminPage } from "./page-guard";
export type { AuthorizationUser, OwnedResource } from "./types";
