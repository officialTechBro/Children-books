export interface AuthorizationUser {
  id: string;
  name: string | null;
  email: string | null;
  sessionId: string;
  lastAuthenticatedAt: Date | null;
  permissions: ReadonlySet<string>;
  roles: readonly string[];
}

export class AuthorizationError extends Error {
  constructor(
    public readonly code:
      "UNAUTHENTICATED" | "FORBIDDEN" | "NOT_FOUND" | "RECENT_AUTHENTICATION_REQUIRED" | "CONFLICT",
    message: string,
  ) {
    super(message);
    this.name = "AuthorizationError";
  }
}

export interface OwnedResource {
  ownerId: string;
}
