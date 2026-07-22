import { NextResponse } from "next/server";

export function GET(): NextResponse {
  return NextResponse.json(
    {
      status: "ok",
      service: "little-minds-learning-store",
      timestamp: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
