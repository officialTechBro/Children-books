import { NextResponse } from "next/server";
import { z } from "zod";

import { findMockUserByEmail, getMockAdminIdentity } from "@/lib/fixtures";
import {
  createMockSessionValue,
  MOCK_LOGIN_PASSWORD,
  MOCK_SESSION_COOKIE,
} from "@/server/auth/mock-session";

const loginSchema = z.object({
  email: z.email(),
  password: z.string(),
  remember: z.boolean().default(false),
});

export async function POST(request: Request): Promise<Response> {
  if (process.env.NODE_ENV === "production") {
    return new Response(null, { status: 404 });
  }

  const parsed = loginSchema.safeParse(await request.json());
  const user = parsed.success ? findMockUserByEmail(parsed.data.email) : null;
  if (!parsed.success || !user || parsed.data.password !== MOCK_LOGIN_PASSWORD) {
    return NextResponse.json({ error: "The email or password is incorrect." }, { status: 401 });
  }

  const identity = getMockAdminIdentity(user.id);
  const isAdministrator =
    identity?.roles.some((role) => role.key === "super-admin" || role.key === "admin") ?? false;
  const destination = isAdministrator ? "/admin" : "/products";
  const response = NextResponse.json({
    success: true,
    destination,
    user: { name: user.name, email: user.email },
  });
  response.cookies.set({
    name: MOCK_SESSION_COOKIE,
    value: createMockSessionValue(user.id, parsed.data.remember),
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
    maxAge: parsed.data.remember ? 7 * 24 * 60 * 60 : 8 * 60 * 60,
  });
  return response;
}
