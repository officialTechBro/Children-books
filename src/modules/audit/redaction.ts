const REDACTED = "[REDACTED]";
const SENSITIVE_KEY =
  /password|secret|token|authorization|cookie|card|cvv|pin|email|phone|address/i;

export function redactAuditValue(value: unknown, key = ""): unknown {
  if (SENSITIVE_KEY.test(key)) return REDACTED;
  if (Array.isArray(value)) return value.map((item) => redactAuditValue(item));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([childKey, childValue]) => [
        childKey,
        redactAuditValue(childValue, childKey),
      ]),
    );
  }
  return value;
}
