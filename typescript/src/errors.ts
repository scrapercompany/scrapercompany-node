/**
 * Typed errors.
 *
 * Everything the SDK throws derives from {@link ScraperCompanyError}. HTTP error responses become
 * {@link APIStatusError} subclasses (one per documented status); failures before a response arrives
 * become {@link APIConnectionError} / {@link APITimeoutError}. Failed API calls are free, so catching
 * and retrying them costs no credits.
 */

export class ScraperCompanyError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = new.target.name;
  }
}

/** No API key was passed and `SCRAPERCOMPANY_API_KEY` is not set. */
export class MissingAPIKeyError extends ScraperCompanyError {}

export interface CreditLimitExceededInit {
  creditsCharged?: number | null;
  totalCreditsCharged: number;
  maxCredits: number;
  path: string;
  response?: unknown;
}

/** A call exceeded the configured `maxCredits` client or per-call guardrail. */
export class CreditLimitExceededError extends ScraperCompanyError {
  readonly creditsCharged: number | null;
  readonly totalCreditsCharged: number;
  readonly maxCredits: number;
  readonly path: string;
  readonly response?: unknown;

  constructor(message: string, init: CreditLimitExceededInit) {
    super(message);
    this.creditsCharged = init.creditsCharged ?? null;
    this.totalCreditsCharged = init.totalCreditsCharged;
    this.maxCredits = init.maxCredits;
    this.path = init.path;
    this.response = init.response;
  }
}

/** The API answered 2xx but the body was not valid JSON. */
export class InvalidResponseError extends ScraperCompanyError {
  readonly status: number;
  readonly requestId: string | null;
  readonly body: string;
  constructor(message: string, init: { status: number; requestId: string | null; body: string }) {
    super(message);
    this.status = init.status;
    this.requestId = init.requestId;
    this.body = init.body;
  }
}

/** The request never produced an HTTP response (DNS, TLS, connection reset...). */
export class APIConnectionError extends ScraperCompanyError {
  constructor(message = 'Connection error.', options?: { cause?: unknown }) {
    super(message, options);
  }
}

/** The caller aborted the request through `options.signal`. */
export class APIUserAbortError extends ScraperCompanyError {
  constructor(message = 'Request was aborted.', options?: { cause?: unknown }) {
    super(message, options);
  }
}

/** The request timed out. Timeouts are not retried: the call may have completed server-side. */
export class APITimeoutError extends APIConnectionError {
  constructor(message = 'Request timed out.', options?: { cause?: unknown }) {
    super(message, options);
  }
}

/** A single validation problem from a 422 response. */
export interface ValidationProblem {
  loc: Array<string | number>;
  msg: string;
  type: string;
  [key: string]: unknown;
}

export interface APIStatusErrorInit {
  status: number;
  detail?: unknown;
  body?: unknown;
  requestId?: string | null;
  headers?: Headers;
}

/** The API returned a non-2xx status. */
export class APIStatusError extends ScraperCompanyError {
  /** HTTP status code. */
  readonly status: number;
  /** The `detail` field of the JSON body: a string, or a list of problems for 422. */
  readonly detail: unknown;
  /** The parsed JSON body (or the raw text when it was not JSON). */
  readonly body: unknown;
  /** The `x-request-id` header (`req_...`); quote it when contacting support. */
  readonly requestId: string | null;
  readonly headers: Headers;

  constructor(message: string, init: APIStatusErrorInit) {
    super(message);
    this.status = init.status;
    this.detail = init.detail;
    this.body = init.body;
    this.requestId = init.requestId ?? null;
    this.headers = init.headers ?? new Headers();
  }

  /** Validation problems (`loc`, `msg`, `type`) when `detail` is a list, else `[]`. */
  get errors(): ValidationProblem[] {
    return Array.isArray(this.detail)
      ? (this.detail.filter((e) => typeof e === 'object' && e !== null) as ValidationProblem[])
      : [];
  }
}

/** 400: well-formed but unusable parameters. */
export class BadRequestError extends APIStatusError {}
/** 401: missing or invalid API key. */
export class AuthenticationError extends APIStatusError {}
/** 402: not enough credits (only once credit enforcement is on). */
export class InsufficientCreditsError extends APIStatusError {}
/** 404: unknown property, stay window, job or request. */
export class NotFoundError extends APIStatusError {}
/** 409: an Idempotency-Key was reused with a different body. */
export class ConflictError extends APIStatusError {}
/** 422: request validation failed. See {@link APIStatusError.errors}. */
export class ValidationError extends APIStatusError {}
/** 429: per-minute rate limit or plan concurrency limit reached. Retried automatically. */
export class RateLimitError extends APIStatusError {}
/** 502: the upstream source failed, blocked the request or returned something unusable. */
export class UpstreamError extends APIStatusError {}
/** 503: a dependency is temporarily unavailable. */
export class ServiceUnavailableError extends APIStatusError {}
/** Any other 5xx. */
export class InternalServerError extends APIStatusError {}

const BY_STATUS: Record<number, typeof APIStatusError> = {
  400: BadRequestError,
  401: AuthenticationError,
  402: InsufficientCreditsError,
  404: NotFoundError,
  409: ConflictError,
  422: ValidationError,
  429: RateLimitError,
  502: UpstreamError,
  503: ServiceUnavailableError,
};

function describe(detail: unknown, fallback: string): string {
  if (typeof detail === 'string' && detail) return detail;
  if (Array.isArray(detail) && detail.length > 0) {
    return detail
      .map((item) => {
        if (typeof item === 'object' && item !== null) {
          const e = item as Partial<ValidationProblem>;
          const loc = (e.loc ?? []).join('.');
          const msg = e.msg ?? e.type ?? 'invalid';
          return loc ? `${loc}: ${msg}` : msg;
        }
        return String(item);
      })
      .join('; ');
  }
  return fallback;
}

/** @internal */
export function makeStatusError(
  status: number,
  body: unknown,
  requestId: string | null,
  headers: Headers,
  statusText = '',
): APIStatusError {
  const detail =
    typeof body === 'object' && body !== null && 'detail' in body
      ? (body as { detail: unknown }).detail
      : undefined;
  const fallback = typeof body === 'string' && body ? body : statusText || `HTTP ${status}`;
  const message = `${status} ${describe(detail, fallback)}${requestId ? ` (request ${requestId})` : ''}`;
  const Cls = BY_STATUS[status] ?? (status >= 500 ? InternalServerError : APIStatusError);
  return new Cls(message, { status, detail, body, requestId, headers });
}
