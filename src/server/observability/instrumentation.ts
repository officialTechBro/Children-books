import { logger } from "./logger";

import type { Logger } from "pino";

export interface ErrorContext {
  requestId?: string;
  operation: string;
  tags?: Readonly<Record<string, string>>;
}

export interface ErrorReporter {
  capture(error: unknown, context: ErrorContext): void;
}

export class LogErrorReporter implements ErrorReporter {
  public constructor(private readonly output: Logger = logger) {}

  public capture(error: unknown, context: ErrorContext): void {
    const normalizedError = error instanceof Error ? error : new Error("Unknown application error");
    this.output.error({ err: normalizedError, ...context }, "Application operation failed");
  }
}

export const errorReporter: ErrorReporter = new LogErrorReporter();

export function registerObservability(): void {
  logger.info("Server observability registered");
}
