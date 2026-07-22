import { logger } from "../src/server/observability/logger";

const checkOnly = process.argv.includes("--check");

if (checkOnly) {
  logger.info("Worker entrypoint validation passed");
  logger.flush(() => process.exit(0));
} else {
  logger.info("Worker started with no registered Phase 1 jobs");

  const shutdown = (signal: NodeJS.Signals): void => {
    logger.info({ signal }, "Worker stopped");
    process.exit(0);
  };

  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);
}
