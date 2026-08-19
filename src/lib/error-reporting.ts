/**
 * Generic error reporting utility.
 * Replaces the Lovable-specific error reporter.
 * Extend this to plug in your own error monitoring (e.g. Sentry, Datadog).
 */
export function reportError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  console.error("[Sunaru Error]", error, context);
}
