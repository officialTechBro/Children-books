import { PassThrough } from "node:stream";

import { describe, expect, it } from "vitest";

import { createLogger, createRequestContext } from "@/server/observability/logger";

describe("observability logger", () => {
  it("redacts credentials from structured logs", () => {
    const destination = new PassThrough();
    let output = "";
    destination.on("data", (chunk: Buffer) => {
      output += chunk.toString("utf8");
    });

    const testLogger = createLogger(destination);
    testLogger.info({ password: "do-not-log", token: "private-token" }, "redaction check");

    expect(output).toContain("[REDACTED]");
    expect(output).not.toContain("do-not-log");
    expect(output).not.toContain("private-token");
  });

  it("preserves supplied request correlation identifiers", () => {
    const headers = new Headers({
      "x-request-id": "request-123",
      "x-correlation-id": "correlation-456",
    });

    expect(createRequestContext(headers)).toEqual({
      requestId: "request-123",
      correlationId: "correlation-456",
    });
  });
});
