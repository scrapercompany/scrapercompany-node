import { type ApiResponse, sleepMs, type Transport } from './core.js';
import { APITimeoutError, ScraperCompanyError } from './errors.js';

export const TERMINAL_JOB_STATUSES: ReadonlySet<string> = new Set([
  'succeeded',
  'partial',
  'failed',
  'cancelled',
  'canceled',
  'completed',
  'error',
]);

export interface JobLike {
  id?: string;
  job_id?: string;
  poll_url?: string;
  status_url?: string;
  status?: string;
}

export type JobInput = string | JobLike | ApiResponse<JobLike>;

export interface WaitForJobOptions<T = JobLike> {
  /** Force `'async'` (`/v1/async/jobs/{id}`) or `'calendar'` (`/v1/jobs/{id}`). Auto-detected when omitted. */
  kind?: 'async' | 'calendar';
  /** Initial polling interval in ms (default `1000`). */
  initialIntervalMs?: number;
  /** Maximum polling interval in ms (default `10000`). */
  maxIntervalMs?: number;
  /** Exponential backoff multiplier (default `1.5`). */
  backoffFactor?: number;
  /** Total polling timeout in ms (default `300000`, 5 minutes). */
  timeoutMs?: number;
  /** Forward `include_results` query parameter on async job polls. */
  includeResults?: boolean;
  /** Optional hook called after each poll response. */
  onPoll?: (res: ApiResponse<T>, attempt: number) => void | Promise<void>;
  /** Abort polling. Throws {@link APIUserAbortError}. */
  signal?: AbortSignal;
}

function isApiResponse(v: JobInput): v is ApiResponse<JobLike> {
  return typeof v === 'object' && v !== null && 'data' in v && 'status' in v && 'headers' in v;
}

function resolvePollPath(job: JobInput, kind?: 'async' | 'calendar'): string {
  const data: JobLike | null = isApiResponse(job) ? job.data : typeof job === 'object' ? job : null;
  if (data) {
    const pollUrl = data.poll_url || data.status_url;
    if (typeof pollUrl === 'string' && pollUrl.length > 0) return pollUrl;
    const id = data.job_id || data.id;
    if (typeof id !== 'string' || !id) {
      throw new ScraperCompanyError('Job object must contain poll_url, job_id, or id.');
    }
    const resolved = kind ?? (id.startsWith('refreshjob_') ? 'calendar' : 'async');
    return resolved === 'calendar'
      ? `/v1/jobs/${encodeURIComponent(id)}`
      : `/v1/async/jobs/${encodeURIComponent(id)}`;
  }
  if (typeof job === 'string' && job.length > 0) {
    const resolved = kind ?? (job.startsWith('refreshjob_') ? 'calendar' : 'async');
    return resolved === 'calendar'
      ? `/v1/jobs/${encodeURIComponent(job)}`
      : `/v1/async/jobs/${encodeURIComponent(job)}`;
  }
  throw new ScraperCompanyError('job must be a job_id string, a job object, or an ApiResponse.');
}

function isTerminal(data: unknown): boolean {
  if (!data || typeof data !== 'object') return false;
  const status = (data as { status?: unknown }).status;
  return typeof status === 'string' && TERMINAL_JOB_STATUSES.has(status.toLowerCase());
}

/**
 * Poll an async or calendar job with exponential backoff until it reaches a terminal state.
 *
 * Accepts a `job_id` string, a job object, or the `ApiResponse` returned by `asyncJobs.submit()`
 * or `calendarJobs.submit()`. Throws {@link APITimeoutError} if `timeoutMs` elapses first.
 */
export async function waitForJob<T extends JobLike = JobLike>(
  client: Transport,
  job: JobInput,
  options: WaitForJobOptions<T> = {},
): Promise<ApiResponse<T>> {
  const initialIntervalMs = options.initialIntervalMs ?? 1000;
  const maxIntervalMs = Math.max(initialIntervalMs, options.maxIntervalMs ?? 10_000);
  const backoffFactor = options.backoffFactor ?? 1.5;
  const timeoutMs = options.timeoutMs ?? 300_000;

  if (initialIntervalMs <= 0) {
    throw new ScraperCompanyError(`initialIntervalMs must be > 0, got ${initialIntervalMs}`);
  }
  if (backoffFactor < 1) {
    throw new ScraperCompanyError(`backoffFactor must be >= 1, got ${backoffFactor}`);
  }
  if (timeoutMs <= 0) {
    throw new ScraperCompanyError(`timeoutMs must be > 0, got ${timeoutMs}`);
  }

  const path = resolvePollPath(job, options.kind);
  const query =
    options.includeResults !== undefined ? { include_results: options.includeResults } : undefined;
  const deadline = Date.now() + timeoutMs;
  let delay = initialIntervalMs;
  let attempt = 0;

  for (;;) {
    attempt += 1;
    const res = await client.request<T>('GET', path, { query }, { signal: options.signal });
    if (options.onPoll) {
      await options.onPoll(res, attempt);
    }
    if (isTerminal(res.data)) {
      return res;
    }
    const remaining = deadline - Date.now();
    if (remaining <= 0) {
      const status = (res.data as { status?: unknown } | null)?.status ?? 'unknown';
      throw new APITimeoutError(
        `Job polling timed out after ${timeoutMs}ms (path=${path}, last status=${String(status)}).`,
      );
    }
    await sleepMs(Math.min(delay, remaining), options.signal);
    delay = Math.min(maxIntervalMs, Math.round(delay * backoffFactor));
  }
}
