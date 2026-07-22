import { NextResponse } from "next/server";

import { getEnvironmentReadiness } from "@/server/env";
import { createRequestContext, logger } from "@/server/observability/logger";

export function GET(request: Request): NextResponse {
  const context = createRequestContext(request.headers);
  const environment = getEnvironmentReadiness();
  const ready = environment.ready;

  if (!ready) {
    logger.warn(
      { ...context, missingConfigurationCount: environment.missingCount },
      "Readiness check failed",
    );
  }

  return NextResponse.json(
    {
      status: ready ? "ready" : "not-ready",
      checks: {
        configuration: ready ? "ok" : "unavailable",
      },
      requestId: context.requestId,
      timestamp: new Date().toISOString(),
    },
    {
      status: ready ? 200 : 503,
      headers: {
        "Cache-Control": "no-store",
        "x-request-id": context.requestId,
      },
    },
  );
}
