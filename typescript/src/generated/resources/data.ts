// AUTO-GENERATED from spec/openapi.json by tools/generate.py. Do not edit by hand.
// biome-ignore-all lint: generated file
// biome-ignore-all format: generated file
/* eslint-disable */


import type { ApiResponse, RequestOptions, Transport } from '../../core.js';
import type * as T from '../types.js';


/** Datasets: https://scrapercompany.com/apis */
export class Datasets {
  constructor(private readonly client: Transport) {}

  /**
   * List the datasets we keep fresh.
   *
   * Every dataset with its sources, refresh cadence, item count and the first and last day
   * collected. Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/datasets-list
   */
  list(options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('GET', '/v1/datasets', {}, options);
  }

  /**
   * One dataset: columns, freshness and a sample.
   *
   * Column documentation, freshness and the first 20 current rows. Free.
   *
   * Datasets over ``BIG_ITEMS`` omit the sample (an unfiltered scan is too slow); query
   * ``/latest`` with a filter instead.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/datasets-get
   */
  get(name: string, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('GET', `/v1/datasets/${encodeURIComponent(name)}`, {}, options);
  }

  /**
   * Current value of every item in a dataset.
   *
   * Each item's newest values with ``value_since`` (the day they last changed). One credit per
   * call.
   *
   * Filter on any of the dataset's ``filters`` (listed by
   * ``GET /v1/datasets/{name}``) with ``f.<column>=<value>``, an exact
   * match, e.g. ``f.state=OH&f.code=70551`` on hospital-prices. Datasets
   * over 250,000 items need at least one filter.
   *
   * Credits: 1 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/datasets-latest
   */
  latest(
    name: string,
    params?: T.DatasetsLatestParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('GET', `/v1/datasets/${encodeURIComponent(name)}/latest`, { query: params }, options);
  }

  /**
   * Every recorded change for one item.
   *
   * The item and its change-only history: one row per period its values held, with ``first_seen``
   * and ``last_seen`` days. One credit per call. Snapshot datasets (the FAA registry) keep no
   * history and answer 404.
   *
   * Credits: 1 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/datasets-history
   */
  history(
    name: string,
    params: T.DatasetsHistoryParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('GET', `/v1/datasets/${encodeURIComponent(name)}/history`, { query: params }, options);
  }

  /**
   * Download the full dataset as a SQLite file.
   *
   * A signed link (valid 15 minutes) to the gzipped SQLite file: tables
   * ``items`` and ``observations``, view ``latest``. Open it with sqlite3,
   * DuckDB, pandas or Datasette. Snapshot datasets (the FAA registry) sell
   * only the latest file: an older one could name owners since withheld.
   *
   * Credits: 500 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/datasets-download
   */
  download(
    name: string,
    params?: T.DatasetsDownloadParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('GET', `/v1/datasets/${encodeURIComponent(name)}/download`, { query: params }, options);
  }
}

/** Async jobs, destinations and schedules: https://scrapercompany.com/docs/reference */
export class AsyncJobs {
  constructor(private readonly client: Transport) {}

  /**
   * Operations an account can run asynchronously.
   *
   * The allowlist: every metered operation, its operation id and cost.
   *
   * Only operations with an explicit price can be submitted asynchronously. Items are charged as
   * they run, exactly as the synchronous call is.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/async-operations
   */
  operations(options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('GET', '/v1/async/operations', {}, options);
  }

  /**
   * Read the account callback signing secret.
   *
   * The secret that signs a job callback whose URL is not a registered HTTPS webhook.
   *
   * A callback URL that matches an enabled HTTPS endpoint from `POST /v1/webhooks` is signed with
   * that endpoint's secret instead. A disabled endpoint does not match. This account secret is
   * created on first read and can be read again. `POST /v1/async/callback-secret/rotate` replaces
   * it and keeps the previous secret signing for 24 hours: during that window
   * `x-scrapercompany-signature` lists both HMACs, comma-separated. The signature is HMAC-SHA256
   * of `x-scrapercompany-timestamp` + `.` + the raw body. Dedupe retries on
   * `x-scrapercompany-delivery`. Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/async-callback-secret
   */
  getCallbackSecret(options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('GET', '/v1/async/callback-secret', {}, options);
  }

  /**
   * Rotate the account callback signing secret.
   *
   * Replace the account callback secret. The previous value keeps signing for 24 hours. A
   * registered enabled HTTPS webhook keeps its own secret, and rotating that endpoint takes effect
   * immediately. The new account secret is returned and remains readable. Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/async-callback-secret-rotate
   */
  rotateCallbackSecret(options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/async/callback-secret/rotate', {}, options);
  }

  /**
   * List this account's recent async jobs.
   *
   * Recent jobs owned by this account, without their item bodies. Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/async-jobs-list
   */
  list(
    params?: T.AsyncJobsListParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('GET', '/v1/async/jobs', { query: params }, options);
  }

  /**
   * Submit an operation or a batch to run in the background.
   *
   * Stores the job and answers 202 at once; a stored job survives a restart on our side.
   *
   * Each item names one metered operation (`GET /v1/async/operations`) and carries that
   * operation's normal JSON body. Reusing an `Idempotency-Key` with the same work returns the same
   * job; the same key with different work is a 409. A callback URL is optional and must be public
   * HTTPS.
   *
   * Credits: free to submit; each item is charged its own operation's cost as it runs (listed in
   * `GET /v1/async/operations`). Failed and cancelled items are free
   *
   * @see https://scrapercompany.com/docs/reference/async-jobs-submit
   */
  submit(params?: T.AsyncJobRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/async/jobs', { body: params ?? {}, idempotent: true }, options);
  }

  /**
   * Poll an async job and its per-item results.
   *
   * The job's status plus each item's own status and result.
   *
   * Results stay available until retention removes the job (seven days by default). Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/async-jobs-get
   */
  get(
    jobId: string,
    params?: T.AsyncJobsGetParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('GET', `/v1/async/jobs/${encodeURIComponent(jobId)}`, { query: params }, options);
  }

  /**
   * Cancel a queued or running async job.
   *
   * Cancel queued and running items. Unfinished work is not billed.
   *
   * Credits already captured for an item that was running, or that had started and was put back on
   * the queue, are returned. An item that never started is not refunded. The completion webhook,
   * when configured, is still delivered. Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/async-jobs-cancel
   */
  cancel(jobId: string, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('DELETE', `/v1/async/jobs/${encodeURIComponent(jobId)}`, {}, options);
  }

  /**
   * List saved S3/GCS destinations.
   *
   * This account's destinations; secrets are never included. Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/async-destinations-list
   */
  listDestinations(options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('GET', '/v1/async/destinations', {}, options);
  }

  /**
   * Save an S3 or GCS bucket for job delivery.
   *
   * Store a bucket once; jobs and schedules then reference its id.
   *
   * Credentials are encrypted at rest by the service and are never returned. For `gcs`, the HMAC
   * key is used through GCS's S3-compatibility endpoint.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/async-destinations-create
   */
  createDestination(
    params: T.AsyncDestinationRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/async/destinations', { body: params }, options);
  }

  /**
   * Read a saved S3/GCS destination.
   *
   * One saved bucket for this account, with the secret access key withheld.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/async-destinations-get
   */
  getDestination(
    destinationId: string,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('GET', `/v1/async/destinations/${encodeURIComponent(destinationId)}`, {}, options);
  }

  /**
   * Delete a destination.
   *
   * Delete the saved bucket. Schedules and jobs that referenced it keep running; future deliveries
   * to it stop (a job already delivered keeps its object). Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/async-destinations-delete
   */
  deleteDestination(
    destinationId: string,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('DELETE', `/v1/async/destinations/${encodeURIComponent(destinationId)}`, {}, options);
  }

  /**
   * List async job schedules.
   *
   * This account's recurring jobs, with next/last run state. Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/async-schedules-list
   */
  listSchedules(options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('GET', '/v1/async/schedules', {}, options);
  }

  /**
   * Schedule a recurring async job.
   *
   * Store a job template and cadence. Each due slot becomes a normal async job (same metering,
   * retries, webhook and optional S3/GCS delivery).
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/async-schedules-create
   */
  createSchedule(
    params: T.AsyncScheduleRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/async/schedules', { body: params }, options);
  }

  /**
   * Read an async job schedule.
   *
   * The schedule's template, cadence, next/last run and last job. Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/async-schedules-get
   */
  getSchedule(
    scheduleId: string,
    params?: T.AsyncJobsGetScheduleParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('GET', `/v1/async/schedules/${encodeURIComponent(scheduleId)}`, { query: params }, options);
  }

  /**
   * Replace an async job schedule.
   *
   * Full replacement: send the complete schedule, as on creation. The next run is recomputed from
   * now; a disabled schedule has no next run.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/async-schedules-update
   */
  updateSchedule(
    scheduleId: string,
    params: T.AsyncScheduleRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('PUT', `/v1/async/schedules/${encodeURIComponent(scheduleId)}`, { body: params }, options);
  }

  /**
   * Delete an async job schedule.
   *
   * Stop future runs. Jobs already created (including a running one) keep running. Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/async-schedules-delete
   */
  deleteSchedule(scheduleId: string, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('DELETE', `/v1/async/schedules/${encodeURIComponent(scheduleId)}`, {}, options);
  }

  /**
   * Run a schedule now.
   *
   * Create one job from the schedule immediately, without changing the cadence. It is metered and
   * delivered like any other async job. Free to submit; the items are charged as they run.
   *
   * Credits: free to submit; each item is charged its own operation's cost as it runs. Failed and
   * cancelled items are free
   *
   * @see https://scrapercompany.com/docs/reference/async-schedules-run
   */
  runSchedule(scheduleId: string, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', `/v1/async/schedules/${encodeURIComponent(scheduleId)}/run`, {}, options);
  }
}

/** Markets: https://scrapercompany.com/docs/reference/markets */
export class Markets {
  constructor(private readonly client: Transport) {}

  /**
   * List configured markets.
   *
   * The markets this deployment is configured for.
   *
   * Each entry carries the currency its rates are quoted in and whether that market's published
   * rates include tax, so a caller can pick a market without hard-coding either fact. Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/markets
   */
  list(options?: RequestOptions): Promise<ApiResponse<T.MarketsResponse>> {
    return this.client.request<T.MarketsResponse>('GET', '/v1/markets', {}, options);
  }
}

/** Usage, request history and billing: https://scrapercompany.com/docs/reference/usage */
export class Account {
  constructor(private readonly client: Transport) {}

  /**
   * Read this API key's usage.
   *
   * Request counts, errors, bytes, and latency for the calling key only.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/usage
   */
  usage(
    params?: T.AccountUsageParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.UsageResponse>> {
    return this.client.request<T.UsageResponse>('GET', '/v1/usage', { query: params }, options);
  }

  /**
   * List this API key's request history.
   *
   * Newest-first metadata with keyset pagination and optional filters.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/requests
   */
  listRequests(
    params?: T.AccountListRequestsParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.RequestHistoryResponse>> {
    return this.client.request<T.RequestHistoryResponse>('GET', '/v1/requests', { query: params }, options);
  }

  /**
   * Read one request-history record.
   *
   * Return 404 for missing records and records owned by another key.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/request-detail
   */
  getRequest(requestId: string, options?: RequestOptions): Promise<ApiResponse<T.RequestRecord>> {
    return this.client.request<T.RequestRecord>('GET', `/v1/requests/${encodeURIComponent(requestId)}`, {}, options);
  }

  /**
   * Plan, credit balance and period.
   *
   * Plan, credit balance and when the current period ends.
   *
   * The first call a new integration should make: it reports whether the key is metered at all,
   * what it has left and what renews when. Free.
   *
   * Tip: every metered response also returns `x-credits-charged` and
   * `x-credits-remaining` HTTP headers at no extra latency, so you do not need
   * to poll `GET /v1/billing` between requests to track your balance.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/billing
   */
  billing(options?: RequestOptions): Promise<ApiResponse<T.BillingSummary>> {
    return this.client.request<T.BillingSummary>('GET', '/v1/billing', {}, options);
  }

  /**
   * Credit movements, newest first.
   *
   * Credit movements newest first, one page at a time.
   *
   * Each row names the route and the amount, so a bill can be reconciled
   * against the calls that caused it. Paginate with `before` using the
   * `next_before` value from the previous page. Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/billing-ledger
   */
  billingLedger(
    params?: T.AccountBillingLedgerParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.BillingLedger>> {
    return this.client.request<T.BillingLedger>('GET', '/v1/billing/ledger', { query: params }, options);
  }

  /**
   * Plans and per-endpoint credit costs.
   *
   * Every plan, plus the credit cost of every endpoint.
   *
   * This is the authoritative price list — the same table that meters requests — so a caller can
   * cost a workload before spending anything on it. `GET /v1` carries the same per-endpoint costs.
   * Free.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/billing-plans
   */
  billingPlans(options?: RequestOptions): Promise<ApiResponse<T.BillingPlans>> {
    return this.client.request<T.BillingPlans>('GET', '/v1/billing/plans', {}, options);
  }
}

/** Stored rates: https://scrapercompany.com/docs/reference/stored-rates */
export class StoredRates {
  constructor(private readonly client: Transport) {}

  /**
   * Read current stored rates without scraping.
   *
   * Stored-rate lookup with explicit freshness metadata.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/stored-rates
   */
  list(
    params: T.StoredRatesListParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.StoredRatesResponse>> {
    return this.client.request<T.StoredRatesResponse>('GET', '/v1/rates/stored', { query: params }, options);
  }

  /**
   * Inspect stored-rates service status.
   *
   * Operational status and record counts for the stored-rates service.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/storage-status
   */
  status(options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('GET', '/v1/storage/status', {}, options);
  }
}
