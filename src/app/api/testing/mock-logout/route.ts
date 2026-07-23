import { NextResponse } from "next/server";

import { MOCK_SESSION_COOKIE } from "@/server/auth/mock-session";

export async function POST(): Promise<Response> {
  if (process.env.NODE_ENV === "production") {
    return new Response(null, { status: 404 });
  }
  const response = NextResponse.json({ success: true });
  response.cookies.delete(MOCK_SESSION_COOKIE);
  return response;
}
