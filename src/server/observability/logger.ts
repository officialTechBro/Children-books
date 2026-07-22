import pino, { type DestinationStream, type Logger, type LoggerOptions } from "pino";

const REDACTED_PATHS = [
  "password",
  "token",
  "authorization",
  "cookie",
  "req.headers.authorization",
  "req.headers.cookie",
  "request.headers.authorization",
  "request.headers.cookie",
  "body.password",
  "body.card",
  "body.bank",
  "*.secret",
  "*.apiKey",
] as const;

const options: LoggerOptions = {
  level: process.env.LOG_LEVEL ?? "info",
  base: {
    service: "little-minds-learning-store",
    environment: process.env.NODE_ENV ?? "development",
  },
  redact: {
    paths: [...REDACTED_PATHS],
    censor: "[REDACTED]",
  },
  serializers: {
    error: pino.stdSerializers.err,
    err: pino.stdSerializers.err,
    request(request: { method?: string; url?: string; requestId?: string }) {
      return {
        method: request.method,
        path: request.url?.split("?")[0],
        requestId: request.requestId,
      };
    },
  },
};

export function createLogger(destination?: DestinationStream): Logger {
  return destination ? pino(options, destination) : pino(options);
}

export const logger = createLogger();

export interface RequestContext {
  requestId: string;
  correlationId: string;
}

export function createRequestContext(headers: Headers): RequestContext {
  const requestId = headers.get("x-request-id") ?? crypto.randomUUID();
  const correlationId = headers.get("x-correlation-id") ?? requestId;
  return { requestId, correlationId };
}
