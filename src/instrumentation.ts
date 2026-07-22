export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { registerObservability } = await import("@/server/observability/instrumentation");
    registerObservability();
  }
}
