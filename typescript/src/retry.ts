/** Retry policy. */

/**
 * Statuses worth retrying: 429 = rate/concurrency limit; 502/503 = upstream or dependency trouble (the two
 * 5xx the API documents); 500/504 = what a gateway in front of it can return. Failed calls are free, so a
 * retry costs nothing. Other 4xx are problems with the request and would fail the same way again.
 */
export const RETRY_STATUSES: ReadonlySet<number> = new Set([429, 500, 502, 503, 504]);

export const INITIAL_DELAY_MS = 500;
export const MAX_DELAY_MS = 30_000;
export const MAX_RETRY_AFTER_MS = 60_000;

/** Milliseconds from a `Retry-After` header (the API does not send one today, but a gateway might). */
export function parseRetryAfter(headers: Headers): number | null {
  const raw = headers.get('retry-after');
  if (!raw) return null;
  const seconds = Number(raw);
  if (Number.isFinite(seconds)) return Math.max(0, seconds * 1000);
  const date = Date.parse(raw);
  return Number.isNaN(date) ? null : Math.max(0, date - Date.now());
}

/** Milliseconds to wait before the next attempt, given how many attempts have been made so far. */
export function backoffDelay(attemptsMade: number): number {
  const base = Math.min(INITIAL_DELAY_MS * 2 ** (attemptsMade - 1), MAX_DELAY_MS);
  return base * (1 - 0.25 * Math.random()); // 75-100%: spreads out clients that failed together
}

/**
 * How long to wait before retrying, or `null` to stop retrying.
 *
 * A server-provided `Retry-After` wins. If it asks for longer than we are willing to wait
 * (`MAX_RETRY_AFTER_MS`), retrying after a short backoff would just burn the remaining attempts
 * against a server that said "not yet", so we give up and surface the error instead.
 */
export function retryDelay(attemptsMade: number, retryAfterMs: number | null = null): number | null {
  if (retryAfterMs !== null) return retryAfterMs <= MAX_RETRY_AFTER_MS ? retryAfterMs : null;
  return backoffDelay(attemptsMade);
}
