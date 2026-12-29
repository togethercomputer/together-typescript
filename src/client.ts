// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import type { RequestInit, RequestInfo, BodyInit } from './internal/builtin-types';
import type { HTTPMethod, PromiseOrValue, MergedRequestInit, FinalizedRequestInit } from './internal/types';
import { uuid4 } from './internal/utils/uuid';
import { validatePositiveInteger, isAbsoluteURL, safeJSON } from './internal/utils/values';
import { sleep } from './internal/utils/sleep';
export type { Logger, LogLevel } from './internal/utils/log';
import { castToError, isAbortError } from './internal/errors';
import type { APIResponseProps } from './internal/parse';
import { getPlatformHeaders } from './internal/detect-platform';
import * as Shims from './internal/shims';
import * as Opts from './internal/request-options';
import { stringifyQuery } from './internal/utils/query';
import { VERSION } from './version';
import * as Errors from './core/error';
import * as Pagination from './core/pagination';
import { AbstractPage, type CursorPaginationParams, CursorPaginationResponse } from './core/pagination';
import * as Uploads from './core/uploads';
import * as API from './resources/index';
import * as TopLevelAPI from './resources/top-level';
import {
  WhoamiAPIKey,
  WhoamiOrgAPIKey,
  WhoamiOrganization,
  WhoamiProject,
  WhoamiProjectAPIKey,
  WhoamiResponse,
  WhoamiUser,
  WhoamiUserJwt,
  WhoamiUserOrgJwt,
  WhoamiUserOrgProjectJwt,
} from './resources/top-level';
import { APIPromise } from './core/api-promise';
import {
  BatchCreateParams,
  BatchCreateResponse,
  BatchJob,
  BatchListResponse,
  Batches,
} from './resources/batches';
import {
  Completion,
  CompletionChunk,
  CompletionCreateParams,
  CompletionCreateParamsNonStreaming,
  CompletionCreateParamsStreaming,
  Completions,
  LogProbs,
  ToolChoice,
  Tools,
} from './resources/completions';
import { Embedding, EmbeddingCreateParams, Embeddings } from './resources/embeddings';
import {
  EvalCreateParams,
  EvalCreateResponse,
  EvalListParams,
  EvalListResponse,
  EvalStatusResponse,
  Evals,
  EvaluationJob,
} from './resources/evals';
import {
  FileDeleteResponse,
  FileList,
  FileListParams,
  FilePurpose,
  FileResponse,
  FileType,
  Files,
} from './resources/files';
import {
  FineTunePreviewResponse,
  FineTunePreviewRow,
  FineTuneTokenizedDatasetRetrieveResponse,
  FineTuning,
  FineTuningCancelResponse,
  FineTuningContentParams,
  FineTuningCreateParams,
  FineTuningCreateResponse,
  FineTuningDeleteResponse,
  FineTuningEstimatePriceParams,
  FineTuningEstimatePriceResponse,
  FineTuningListCheckpointsResponse,
  FineTuningListEventsResponse,
  FineTuningListMetricsParams,
  FineTuningListMetricsResponse,
  FineTuningListResponse,
  FineTuningModelLimitsParams,
  FineTuningPreviewParams,
  FinetuneEvent,
  FinetuneEventType,
  FinetuneModelLimits,
  FinetuneResponse,
} from './resources/fine-tuning';
import { ImageDataB64, ImageDataURL, ImageFile, ImageGenerateParams, Images } from './resources/images';
import { Project, ProjectListParams, Projects, ProjectsCursorPagination } from './resources/projects';
import { Rerank, RerankCreateParams, RerankCreateResponse } from './resources/rerank';
import { VideoCreateParams, VideoJob, Videos } from './resources/videos';
import { Audio, AudioFile, AudioSpeechStreamChunk } from './resources/audio/audio';
import { Beta } from './resources/beta/beta';
import { Chat } from './resources/chat/chat';
import {
  Cluster,
  ClusterCheckCapacityParams,
  ClusterCheckCapacityResponse,
  ClusterCreateParams,
  ClusterDeleteResponse,
  ClusterListParams,
  ClusterListRegionsResponse,
  ClusterListResponse,
  ClusterUpdateParams,
  Clusters,
} from './resources/clusters/clusters';
import {
  AbMember,
  DeploymentAutoscaling,
  DeploymentMetrics,
  DeploymentPlacementConfig,
  DeploymentStatus,
  Endpoint,
  EndpointAnalyticsParams,
  EndpointAnalyticsResponse,
  EndpointCreateParams,
  EndpointDeleteParams,
  EndpointDeleteResponse,
  EndpointDeployment,
  EndpointDeploymentSummary,
  EndpointIPAllowlist,
  EndpointListEventsParams,
  EndpointListEventsResponse,
  EndpointListEventsResponsesCursorPagination,
  EndpointListOrgScopedParams,
  EndpointListParams,
  EndpointRetrieveParams,
  EndpointTrafficSplitEntry,
  EndpointUpdateParams,
  Endpoints,
  EndpointsCursorPagination,
  ErrorMetrics,
  LatencyMetrics,
  MetricsTimeRange,
  RequestMetrics,
  ResourceUtilization,
  RuntimeInfo,
  ScalingMetric,
  ScalingPolicy,
  ScalingRules,
  ShadowAdaptiveKeyBasedSampling,
  ShadowAdaptiveKeyBasedSamplingResponse,
  ShadowAdaptiveUniformSampling,
  ShadowAdaptiveUniformSamplingResponse,
  ShadowEndpointSource,
  ShadowEndpointSourceResponse,
  ShadowKeyBasedSampling,
  ShadowKeyBasedSamplingResponse,
  ShadowSource,
  ShadowSourceResponse,
  ShadowUniformSampling,
  ShadowUniformSamplingResponse,
  ThroughputMetrics,
  TimeSeriesDataPoint,
  TokenMetrics,
} from './resources/endpoints/endpoints';
import {
  Model,
  ModelCreateParams,
  ModelDeleteParams,
  ModelDeleteResponse,
  ModelDtypeCount,
  ModelListFilesParams,
  ModelListFilesResponse,
  ModelListOrgScopedParams,
  ModelListParams,
  ModelListRevisionsParams,
  ModelListRevisionsResponse,
  ModelListSupportedParams,
  ModelParameters,
  ModelRetrieveParams,
  ModelUpdateParams,
  ModelWeights,
  Models,
  ModelsCursorPagination,
  SupportedModel,
  SupportedModelDeploymentProfile,
  SupportedModelPerformanceBenchmarks,
  SupportedModelsCursorPagination,
} from './resources/models/models';
import { Organization } from './resources/organization/organization';
import { type Fetch } from './internal/builtin-types';
import { HeadersLike, NullableHeaders, buildHeaders } from './internal/headers';
import { FinalRequestOptions, RequestOptions } from './internal/request-options';
import { readEnv } from './internal/utils/env';
import {
  type LogLevel,
  type Logger,
  formatRequestDetails,
  loggerFor,
  parseLogLevel,
} from './internal/utils/log';
import { isEmptyObj } from './internal/utils/values';

export interface ClientOptions {
  /**
   * Together project ID
   */
  projectID?: string | null | undefined;

  /**
   * Defaults to process.env['TOGETHER_API_KEY'].
   */
  apiKey?: string | undefined;

  /**
   * Override the default base URL for the API, e.g., "https://api.example.com/v2/"
   *
   * Defaults to process.env['TOGETHER_BASE_URL'].
   */
  baseURL?: string | null | undefined;

  /**
   * The maximum amount of time (in milliseconds) that the client should wait for a response
   * from the server before timing out a single request.
   *
   * Note that request timeouts are retried by default, so in a worst-case scenario you may wait
   * much longer than this timeout before the promise succeeds or fails.
   *
   * @unit milliseconds
   */
  timeout?: number | undefined;
  /**
   * Additional `RequestInit` options to be passed to `fetch` calls.
   * Properties will be overridden by per-request `fetchOptions`.
   */
  fetchOptions?: MergedRequestInit | undefined;

  /**
   * Specify a custom `fetch` function implementation.
   *
   * If not provided, we expect that `fetch` is defined globally.
   */
  fetch?: Fetch | undefined;

  /**
   * The maximum number of times that the client will retry a request in case of a
   * temporary failure, like a network error or a 5XX error from the server.
   *
   * @default 2
   */
  maxRetries?: number | undefined;

  /**
   * Default headers to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * header to `null` in request options.
   */
  defaultHeaders?: HeadersLike | undefined;

  /**
   * Default query parameters to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * param to `undefined` in request options.
   */
  defaultQuery?: Record<string, string | undefined> | undefined;

  /**
   * Set the log level.
   *
   * Defaults to process.env['TOGETHER_LOG'] or 'warn' if it isn't set.
   */
  logLevel?: LogLevel | undefined;

  /**
   * Set the logger.
   *
   * Defaults to globalThis.console.
   */
  logger?: Logger | undefined;
}

/**
 * Base class for Together API clients.
 */
export class BaseTogether {
  projectID: string | null;
  apiKey: string;

  baseURL: string;
  maxRetries: number;
  timeout: number;
  logger: Logger;
  logLevel: LogLevel | undefined;
  fetchOptions: MergedRequestInit | undefined;

  private fetch: Fetch;
  #encoder: Opts.RequestEncoder;
  protected idempotencyHeader?: string;
  private _options: ClientOptions;

  /**
   * API Client for interfacing with the Together API.
   *
   * @param {string | null | undefined} [opts.projectID=process.env['TOGETHER_PROJECT_ID'] ?? null]
   * @param {string | undefined} [opts.apiKey=process.env['TOGETHER_API_KEY'] ?? undefined]
   * @param {string} [opts.baseURL=process.env['TOGETHER_BASE_URL'] ?? https://api.together.ai] - Override the default base URL for the API.
   * @param {number} [opts.timeout=1 minute] - The maximum amount of time (in milliseconds) the client will wait for a response before timing out.
   * @param {MergedRequestInit} [opts.fetchOptions] - Additional `RequestInit` options to be passed to `fetch` calls.
   * @param {Fetch} [opts.fetch] - Specify a custom `fetch` function implementation.
   * @param {number} [opts.maxRetries=2] - The maximum number of times the client will retry a request.
   * @param {HeadersLike} opts.defaultHeaders - Default headers to include with every request to the API.
   * @param {Record<string, string | undefined>} opts.defaultQuery - Default query parameters to include with every request to the API.
   */
  constructor({
    baseURL = readEnv('TOGETHER_BASE_URL'),
    projectID = readEnv('TOGETHER_PROJECT_ID') ?? null,
    apiKey = readEnv('TOGETHER_API_KEY'),
    ...opts
  }: ClientOptions = {}) {
    if (apiKey === undefined) {
      throw new Errors.TogetherError(
        "The TOGETHER_API_KEY environment variable is missing or empty; either provide it, or instantiate the Together client with an apiKey option, like new Together({ apiKey: 'My API Key' }).",
      );
    }

    const options: ClientOptions = {
      projectID,
      apiKey,
      ...opts,
      baseURL: baseURL || `https://api.together.ai`,
    };

    this.baseURL = options.baseURL!;
    this.timeout = options.timeout ?? BaseTogether.DEFAULT_TIMEOUT /* 1 minute */;
    this.logger = options.logger ?? console;
    const defaultLogLevel = 'warn';
    // Set default logLevel early so that we can log a warning in parseLogLevel.
    this.logLevel = defaultLogLevel;
    this.logLevel =
      parseLogLevel(options.logLevel, 'ClientOptions.logLevel', this) ??
      parseLogLevel(readEnv('TOGETHER_LOG'), "process.env['TOGETHER_LOG']", this) ??
      defaultLogLevel;
    this.fetchOptions = options.fetchOptions;
    this.maxRetries = options.maxRetries ?? 2;
    this.fetch = options.fetch ?? Shims.getDefaultFetch();
    this.#encoder = Opts.FallbackEncoder;

    const customHeadersEnv = readEnv('TOGETHER_CUSTOM_HEADERS');
    if (customHeadersEnv) {
      const parsed: Record<string, string> = {};
      for (const line of customHeadersEnv.split('\n')) {
        const colon = line.indexOf(':');
        if (colon >= 0) {
          parsed[line.substring(0, colon).trim()] = line.substring(colon + 1).trim();
        }
      }
      options.defaultHeaders = { ...parsed, ...options.defaultHeaders };
    }

    this._options = options;

    this.projectID = projectID;
    this.apiKey = apiKey;
  }

  /**
   * Create a new client instance re-using the same options given to the current client with optional overriding.
   */
  withOptions(options: Partial<ClientOptions>): this {
    const client = new (this.constructor as any as new (props: ClientOptions) => typeof this)({
      ...this._options,
      baseURL: this.baseURL,
      maxRetries: this.maxRetries,
      timeout: this.timeout,
      logger: this.logger,
      logLevel: this.logLevel,
      fetch: this.fetch,
      fetchOptions: this.fetchOptions,
      projectID: this.projectID,
      apiKey: this.apiKey,
      ...options,
    });
    return client;
  }

  /**
   * Check whether the base URL is set to its default.
   */
  #baseURLOverridden(): boolean {
    return this.baseURL !== 'https://api.together.ai';
  }

  /**
   * Returns identity information for the authenticated caller. Accepts project API
   * keys, organization API keys, and user session JWTs. The response `type`
   * indicates which fields are present. For project-scoped credentials,
   * `project.slug` can be used with an endpoint slug as
   * `<project_slug>/<endpoint_slug>` to form the `model` value in dedicated endpoint
   * inference calls.
   */
  whoami(options?: RequestOptions): APIPromise<TopLevelAPI.WhoamiResponse> {
    return this.get('/v3/whoami', options);
  }

  protected defaultQuery(): Record<string, string | undefined> | undefined {
    return this._options.defaultQuery;
  }

  protected validateHeaders({ values, nulls }: NullableHeaders) {
    return;
  }

  protected async authHeaders(opts: FinalRequestOptions): Promise<NullableHeaders | undefined> {
    return buildHeaders([{ Authorization: `Bearer ${this.apiKey}` }]);
  }

  protected stringifyQuery(query: object | Record<string, unknown>): string {
    return stringifyQuery(query);
  }

  private getUserAgent(): string {
    return `${this.constructor.name}/JS ${VERSION}`;
  }

  protected defaultIdempotencyKey(): string {
    return `stainless-node-retry-${uuid4()}`;
  }

  protected makeStatusError(
    status: number,
    error: Object,
    message: string | undefined,
    headers: Headers,
  ): Errors.APIError {
    return Errors.APIError.generate(status, error, message, headers);
  }

  buildURL(
    path: string,
    query: Record<string, unknown> | null | undefined,
    defaultBaseURL?: string | undefined,
  ): string {
    const baseURL = (!this.#baseURLOverridden() && defaultBaseURL) || this.baseURL;
    const url =
      isAbsoluteURL(path) ?
        new URL(path)
      : new URL(baseURL + (baseURL.endsWith('/') && path.startsWith('/') ? path.slice(1) : path));

    const defaultQuery = this.defaultQuery();
    const pathQuery = Object.fromEntries(url.searchParams);
    if (!isEmptyObj(defaultQuery) || !isEmptyObj(pathQuery)) {
      query = { ...pathQuery, ...defaultQuery, ...query };
    }

    if (typeof query === 'object' && query && !Array.isArray(query)) {
      url.search = this.stringifyQuery(query);
    }

    return url.toString();
  }

  /**
   * Used as a callback for mutating the given `FinalRequestOptions` object.
   */
  protected async prepareOptions(options: FinalRequestOptions): Promise<void> {}

  /**
   * Used as a callback for mutating the given `RequestInit` object.
   *
   * This is useful for cases where you want to add certain headers based off of
   * the request properties, e.g. `method` or `url`.
   */
  protected async prepareRequest(
    request: RequestInit,
    { url, options }: { url: string; options: FinalRequestOptions },
  ): Promise<void> {}

  get<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('get', path, opts);
  }

  post<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('post', path, opts);
  }

  patch<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('patch', path, opts);
  }

  put<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('put', path, opts);
  }

  delete<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('delete', path, opts);
  }

  private methodRequest<Rsp>(
    method: HTTPMethod,
    path: string,
    opts?: PromiseOrValue<RequestOptions>,
  ): APIPromise<Rsp> {
    return this.request(
      Promise.resolve(opts).then((opts) => {
        return { method, path, ...opts };
      }),
    );
  }

  request<Rsp>(
    options: PromiseOrValue<FinalRequestOptions>,
    remainingRetries: number | null = null,
  ): APIPromise<Rsp> {
    return new APIPromise(this, this.makeRequest(options, remainingRetries, undefined));
  }

  private async makeRequest(
    optionsInput: PromiseOrValue<FinalRequestOptions>,
    retriesRemaining: number | null,
    retryOfRequestLogID: string | undefined,
  ): Promise<APIResponseProps> {
    const options = await optionsInput;
    const maxRetries = options.maxRetries ?? this.maxRetries;
    if (retriesRemaining == null) {
      retriesRemaining = maxRetries;
    }

    await this.prepareOptions(options);

    const { req, url, timeout } = await this.buildRequest(options, {
      retryCount: maxRetries - retriesRemaining,
    });

    await this.prepareRequest(req, { url, options });

    /** Not an API request ID, just for correlating local log entries. */
    const requestLogID = 'log_' + ((Math.random() * (1 << 24)) | 0).toString(16).padStart(6, '0');
    const retryLogStr = retryOfRequestLogID === undefined ? '' : `, retryOf: ${retryOfRequestLogID}`;
    const startTime = Date.now();

    loggerFor(this).debug(
      `[${requestLogID}] sending request`,
      formatRequestDetails({
        retryOfRequestLogID,
        method: options.method,
        url,
        options,
        headers: req.headers,
      }),
    );

    if (options.signal?.aborted) {
      throw new Errors.APIUserAbortError();
    }

    const controller = new AbortController();
    const response = await this.fetchWithTimeout(url, req, timeout, controller).catch(castToError);
    const headersTime = Date.now();

    if (response instanceof globalThis.Error) {
      const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;
      if (options.signal?.aborted) {
        throw new Errors.APIUserAbortError();
      }
      // detect native connection timeout errors
      // deno throws "TypeError: error sending request for url (https://example/): client error (Connect): tcp connect error: Operation timed out (os error 60): Operation timed out (os error 60)"
      // undici throws "TypeError: fetch failed" with cause "ConnectTimeoutError: Connect Timeout Error (attempted address: example:443, timeout: 1ms)"
      // others do not provide enough information to distinguish timeouts from other connection errors
      const isTimeout =
        isAbortError(response) ||
        /timed? ?out/i.test(String(response) + ('cause' in response ? String(response.cause) : ''));
      if (retriesRemaining) {
        loggerFor(this).info(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - ${retryMessage}`,
        );
        loggerFor(this).debug(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url,
            durationMs: headersTime - startTime,
            message: response.message,
          }),
        );
        return this.retryRequest(options, retriesRemaining, retryOfRequestLogID ?? requestLogID);
      }
      loggerFor(this).info(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - error; no more retries left`,
      );
      loggerFor(this).debug(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (error; no more retries left)`,
        formatRequestDetails({
          retryOfRequestLogID,
          url,
          durationMs: headersTime - startTime,
          message: response.message,
        }),
      );
      if (isTimeout) {
        throw new Errors.APIConnectionTimeoutError();
      }
      throw new Errors.APIConnectionError({ cause: response });
    }

    const responseInfo = `[${requestLogID}${retryLogStr}] ${req.method} ${url} ${
      response.ok ? 'succeeded' : 'failed'
    } with status ${response.status} in ${headersTime - startTime}ms`;

    if (!response.ok) {
      const shouldRetry = await this.shouldRetry(response);
      if (retriesRemaining && shouldRetry) {
        const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;

        // We don't need the body of this response.
        await Shims.CancelReadableStream(response.body);
        loggerFor(this).info(`${responseInfo} - ${retryMessage}`);
        loggerFor(this).debug(
          `[${requestLogID}] response error (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url: response.url,
            status: response.status,
            headers: response.headers,
            durationMs: headersTime - startTime,
          }),
        );
        return this.retryRequest(
          options,
          retriesRemaining,
          retryOfRequestLogID ?? requestLogID,
          response.headers,
        );
      }

      const retryMessage = shouldRetry ? `error; no more retries left` : `error; not retryable`;

      loggerFor(this).info(`${responseInfo} - ${retryMessage}`);

      const errText = await response.text().catch((err: any) => castToError(err).message);
      const errJSON = safeJSON(errText) as any;
      const errMessage = errJSON ? undefined : errText;

      loggerFor(this).debug(
        `[${requestLogID}] response error (${retryMessage})`,
        formatRequestDetails({
          retryOfRequestLogID,
          url: response.url,
          status: response.status,
          headers: response.headers,
          message: errMessage,
          durationMs: Date.now() - startTime,
        }),
      );

      const err = this.makeStatusError(response.status, errJSON, errMessage, response.headers);
      throw err;
    }

    loggerFor(this).info(responseInfo);
    loggerFor(this).debug(
      `[${requestLogID}] response start`,
      formatRequestDetails({
        retryOfRequestLogID,
        url: response.url,
        status: response.status,
        headers: response.headers,
        durationMs: headersTime - startTime,
      }),
    );

    return { response, options, controller, requestLogID, retryOfRequestLogID, startTime };
  }

  getAPIList<Item, PageClass extends Pagination.AbstractPage<Item> = Pagination.AbstractPage<Item>>(
    path: string,
    Page: new (...args: any[]) => PageClass,
    opts?: PromiseOrValue<RequestOptions>,
  ): Pagination.PagePromise<PageClass, Item> {
    return this.requestAPIList(
      Page,
      opts && 'then' in opts ?
        opts.then((opts) => ({ method: 'get', path, ...opts }))
      : { method: 'get', path, ...opts },
    );
  }

  requestAPIList<
    Item = unknown,
    PageClass extends Pagination.AbstractPage<Item> = Pagination.AbstractPage<Item>,
  >(
    Page: new (...args: ConstructorParameters<typeof Pagination.AbstractPage>) => PageClass,
    options: PromiseOrValue<FinalRequestOptions>,
  ): Pagination.PagePromise<PageClass, Item> {
    const request = this.makeRequest(options, null, undefined);
    return new Pagination.PagePromise<PageClass, Item>(this as any as Together, request, Page);
  }

  async fetchWithTimeout(
    url: RequestInfo,
    init: RequestInit | undefined,
    ms: number,
    controller: AbortController,
  ): Promise<Response> {
    const { signal, method, ...options } = init || {};
    const abort = this._makeAbort(controller);
    if (signal) signal.addEventListener('abort', abort, { once: true });

    const timeout = setTimeout(abort, ms);

    const isReadableBody =
      ((globalThis as any).ReadableStream && options.body instanceof (globalThis as any).ReadableStream) ||
      (typeof options.body === 'object' && options.body !== null && Symbol.asyncIterator in options.body);

    const fetchOptions: RequestInit = {
      signal: controller.signal as any,
      ...(isReadableBody ? { duplex: 'half' } : {}),
      method: 'GET',
      ...options,
    };
    if (method) {
      // Custom methods like 'patch' need to be uppercased
      // See https://github.com/nodejs/undici/issues/2294
      fetchOptions.method = method.toUpperCase();
    }

    try {
      // use undefined this binding; fetch errors if bound to something else in browser/cloudflare
      return await this.fetch.call(undefined, url, fetchOptions);
    } finally {
      clearTimeout(timeout);
    }
  }

  private async shouldRetry(response: Response): Promise<boolean> {
    // Note this is not a standard header.
    const shouldRetryHeader = response.headers.get('x-should-retry');

    // If the server explicitly says whether or not to retry, obey.
    if (shouldRetryHeader === 'true') return true;
    if (shouldRetryHeader === 'false') return false;

    // Retry on request timeouts.
    if (response.status === 408) return true;

    // Retry on lock timeouts.
    if (response.status === 409) return true;

    // Retry on rate limits.
    if (response.status === 429) return true;

    // Retry internal errors
    // Except 500. These should be considered actual errors that are unlikely to be fixed by a retry.
    if (response.status >= 501) return true;

    return false;
  }

  private async retryRequest(
    options: FinalRequestOptions,
    retriesRemaining: number,
    requestLogID: string,
    responseHeaders?: Headers | undefined,
  ): Promise<APIResponseProps> {
    let timeoutMillis: number | undefined;

    // Note the `retry-after-ms` header may not be standard, but is a good idea and we'd like proactive support for it.
    const retryAfterMillisHeader = responseHeaders?.get('retry-after-ms');
    if (retryAfterMillisHeader) {
      const timeoutMs = parseFloat(retryAfterMillisHeader);
      if (!Number.isNaN(timeoutMs)) {
        timeoutMillis = timeoutMs;
      }
    }

    // About the Retry-After header: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Retry-After
    const retryAfterHeader = responseHeaders?.get('retry-after');
    if (retryAfterHeader && !timeoutMillis) {
      const timeoutSeconds = parseFloat(retryAfterHeader);
      if (!Number.isNaN(timeoutSeconds)) {
        timeoutMillis = timeoutSeconds * 1000;
      } else {
        timeoutMillis = Date.parse(retryAfterHeader) - Date.now();
      }
    }

    // If the API asks us to wait a certain amount of time, just do what it
    // says, but otherwise calculate a default
    if (timeoutMillis === undefined) {
      const maxRetries = options.maxRetries ?? this.maxRetries;
      timeoutMillis = this.calculateDefaultRetryTimeoutMillis(retriesRemaining, maxRetries);
    }
    await sleep(timeoutMillis);

    return this.makeRequest(options, retriesRemaining - 1, requestLogID);
  }

  private calculateDefaultRetryTimeoutMillis(retriesRemaining: number, maxRetries: number): number {
    const initialRetryDelay = 1.0;
    const maxRetryDelay = 10.0;

    const numRetries = maxRetries - retriesRemaining;

    // Apply exponential backoff, but not more than the max.
    const sleepSeconds = Math.min(initialRetryDelay * Math.pow(2, numRetries), maxRetryDelay);

    // Apply some jitter, take up to at most 25 percent of the retry time.
    const jitter = 1 - Math.random() * 0.25;

    return sleepSeconds * jitter * 1000;
  }

  async buildRequest(
    inputOptions: FinalRequestOptions,
    { retryCount = 0 }: { retryCount?: number } = {},
  ): Promise<{ req: FinalizedRequestInit; url: string; timeout: number }> {
    const options = { ...inputOptions };
    const { method, path, query, defaultBaseURL } = options;

    const url = this.buildURL(path!, query as Record<string, unknown>, defaultBaseURL);
    if ('timeout' in options) validatePositiveInteger('timeout', options.timeout);
    options.timeout = options.timeout ?? this.timeout;
    const { bodyHeaders, body } = this.buildBody({ options });
    const reqHeaders = await this.buildHeaders({ options: inputOptions, method, bodyHeaders, retryCount });

    const req: FinalizedRequestInit = {
      method,
      headers: reqHeaders,
      ...(options.signal && { signal: options.signal }),
      ...((globalThis as any).ReadableStream &&
        body instanceof (globalThis as any).ReadableStream && { duplex: 'half' }),
      ...(body && { body }),
      ...((this.fetchOptions as any) ?? {}),
      ...((options.fetchOptions as any) ?? {}),
    };

    return { req, url, timeout: options.timeout };
  }

  private async buildHeaders({
    options,
    method,
    bodyHeaders,
    retryCount,
  }: {
    options: FinalRequestOptions;
    method: HTTPMethod;
    bodyHeaders: HeadersLike;
    retryCount: number;
  }): Promise<Headers> {
    let idempotencyHeaders: HeadersLike = {};
    if (this.idempotencyHeader && method !== 'get') {
      if (!options.idempotencyKey) options.idempotencyKey = this.defaultIdempotencyKey();
      idempotencyHeaders[this.idempotencyHeader] = options.idempotencyKey;
    }

    const headers = buildHeaders([
      idempotencyHeaders,
      {
        Accept: 'application/json',
        'User-Agent': this.getUserAgent(),
        'X-Stainless-Retry-Count': String(retryCount),
        ...(options.timeout ? { 'X-Stainless-Timeout': String(Math.trunc(options.timeout / 1000)) } : {}),
        ...getPlatformHeaders(),
      },
      await this.authHeaders(options),
      this._options.defaultHeaders,
      bodyHeaders,
      options.headers,
    ]);

    this.validateHeaders(headers);

    return headers.values;
  }

  private _makeAbort(controller: AbortController) {
    // note: we can't just inline this method inside `fetchWithTimeout()` because then the closure
    //       would capture all request options, and cause a memory leak.
    return () => controller.abort();
  }

  private buildBody({ options }: { options: FinalRequestOptions }): {
    bodyHeaders: HeadersLike;
    body: BodyInit | undefined;
  } {
    const { body, headers: rawHeaders } = options;
    if (!body) {
      // A resource method always passes a `body` key when its operation defines a
      // request body, even if the caller omitted an optional body param. Keep the
      // content-type for those, and only elide it for operations with no body at
      // all (e.g. GET/DELETE).
      if (body == null && 'body' in options) {
        return this.#encoder({ body, headers: buildHeaders([rawHeaders]) });
      }
      return { bodyHeaders: undefined, body: undefined };
    }
    const headers = buildHeaders([rawHeaders]);
    if (
      // Pass raw type verbatim
      ArrayBuffer.isView(body) ||
      body instanceof ArrayBuffer ||
      body instanceof DataView ||
      (typeof body === 'string' &&
        // Preserve legacy string encoding behavior for now
        headers.values.has('content-type')) ||
      // `Blob` is superset of `File`
      ((globalThis as any).Blob && body instanceof (globalThis as any).Blob) ||
      // `FormData` -> `multipart/form-data`
      body instanceof FormData ||
      // `URLSearchParams` -> `application/x-www-form-urlencoded`
      body instanceof URLSearchParams ||
      // Send chunked stream (each chunk has own `length`)
      ((globalThis as any).ReadableStream && body instanceof (globalThis as any).ReadableStream)
    ) {
      return { bodyHeaders: undefined, body: body as BodyInit };
    } else if (
      typeof body === 'object' &&
      (Symbol.asyncIterator in body ||
        (Symbol.iterator in body && 'next' in body && typeof body.next === 'function'))
    ) {
      return { bodyHeaders: undefined, body: Shims.ReadableStreamFrom(body as AsyncIterable<Uint8Array>) };
    } else if (
      typeof body === 'object' &&
      headers.values.get('content-type') === 'application/x-www-form-urlencoded'
    ) {
      return {
        bodyHeaders: { 'content-type': 'application/x-www-form-urlencoded' },
        body: this.stringifyQuery(body),
      };
    } else {
      return this.#encoder({ body, headers });
    }
  }

  static DEFAULT_TIMEOUT = 60000; // 1 minute
}

/**
 * API Client for interfacing with the Together API.
 */
export class Together extends BaseTogether {
  static Together = this;

  static TogetherError = Errors.TogetherError;
  static APIError = Errors.APIError;
  static APIConnectionError = Errors.APIConnectionError;
  static APIConnectionTimeoutError = Errors.APIConnectionTimeoutError;
  static APIUserAbortError = Errors.APIUserAbortError;
  static NotFoundError = Errors.NotFoundError;
  static ConflictError = Errors.ConflictError;
  static RateLimitError = Errors.RateLimitError;
  static BadRequestError = Errors.BadRequestError;
  static AuthenticationError = Errors.AuthenticationError;
  static InternalServerError = Errors.InternalServerError;
  static PermissionDeniedError = Errors.PermissionDeniedError;
  static UnprocessableEntityError = Errors.UnprocessableEntityError;

  static toFile = Uploads.toFile;

  beta: API.Beta = new API.Beta(this);
  organization: API.Organization = new API.Organization(this);
  clusters: API.Clusters = new API.Clusters(this);
  chat: API.Chat = new API.Chat(this);
  completions: API.Completions = new API.Completions(this);
  embeddings: API.Embeddings = new API.Embeddings(this);
  files: API.Files = new API.Files(this);
  fineTuning: API.FineTuning = new API.FineTuning(this);
  images: API.Images = new API.Images(this);
  videos: API.Videos = new API.Videos(this);
  audio: API.Audio = new API.Audio(this);
  models: API.Models = new API.Models(this);
  endpoints: API.Endpoints = new API.Endpoints(this);
  projects: API.Projects = new API.Projects(this);
  rerank: API.Rerank = new API.Rerank(this);
  batches: API.Batches = new API.Batches(this);
  evals: API.Evals = new API.Evals(this);
}

Together.Beta = Beta;
Together.Organization = Organization;
Together.Clusters = Clusters;
Together.Chat = Chat;
Together.Completions = Completions;
Together.Embeddings = Embeddings;
Together.Files = Files;
Together.FineTuning = FineTuning;
Together.Images = Images;
Together.Videos = Videos;
Together.Audio = Audio;
Together.Models = Models;
Together.Endpoints = Endpoints;
Together.Projects = Projects;
Together.Rerank = Rerank;
Together.Batches = Batches;
Together.Evals = Evals;

export declare namespace Together {
  export type RequestOptions = Opts.RequestOptions;

  export import CursorPagination = Pagination.CursorPagination;
  export {
    type CursorPaginationParams as CursorPaginationParams,
    type CursorPaginationResponse as CursorPaginationResponse,
  };

  export {
    type WhoamiAPIKey as WhoamiAPIKey,
    type WhoamiOrgAPIKey as WhoamiOrgAPIKey,
    type WhoamiOrganization as WhoamiOrganization,
    type WhoamiProject as WhoamiProject,
    type WhoamiProjectAPIKey as WhoamiProjectAPIKey,
    type WhoamiResponse as WhoamiResponse,
    type WhoamiUser as WhoamiUser,
    type WhoamiUserJwt as WhoamiUserJwt,
    type WhoamiUserOrgJwt as WhoamiUserOrgJwt,
    type WhoamiUserOrgProjectJwt as WhoamiUserOrgProjectJwt,
  };

  export { Beta as Beta };

  export { Organization as Organization };

  export {
    Clusters as Clusters,
    type Cluster as Cluster,
    type ClusterListResponse as ClusterListResponse,
    type ClusterDeleteResponse as ClusterDeleteResponse,
    type ClusterCheckCapacityResponse as ClusterCheckCapacityResponse,
    type ClusterListRegionsResponse as ClusterListRegionsResponse,
    type ClusterCreateParams as ClusterCreateParams,
    type ClusterUpdateParams as ClusterUpdateParams,
    type ClusterListParams as ClusterListParams,
    type ClusterCheckCapacityParams as ClusterCheckCapacityParams,
  };

  export { Chat as Chat };

  export {
    Completions as Completions,
    type Completion as Completion,
    type CompletionChunk as CompletionChunk,
    type LogProbs as LogProbs,
    type ToolChoice as ToolChoice,
    type Tools as Tools,
    type CompletionCreateParams as CompletionCreateParams,
    type CompletionCreateParamsNonStreaming as CompletionCreateParamsNonStreaming,
    type CompletionCreateParamsStreaming as CompletionCreateParamsStreaming,
  };

  export {
    Embeddings as Embeddings,
    type Embedding as Embedding,
    type EmbeddingCreateParams as EmbeddingCreateParams,
  };

  export {
    Files as Files,
    type FileList as FileList,
    type FilePurpose as FilePurpose,
    type FileResponse as FileResponse,
    type FileType as FileType,
    type FileDeleteResponse as FileDeleteResponse,
    type FileListParams as FileListParams,
  };

  export {
    FineTuning as FineTuning,
    type FineTunePreviewResponse as FineTunePreviewResponse,
    type FineTunePreviewRow as FineTunePreviewRow,
    type FineTuneTokenizedDatasetRetrieveResponse as FineTuneTokenizedDatasetRetrieveResponse,
    type FinetuneEvent as FinetuneEvent,
    type FinetuneEventType as FinetuneEventType,
    type FinetuneModelLimits as FinetuneModelLimits,
    type FinetuneResponse as FinetuneResponse,
    type FineTuningCreateResponse as FineTuningCreateResponse,
    type FineTuningListResponse as FineTuningListResponse,
    type FineTuningDeleteResponse as FineTuningDeleteResponse,
    type FineTuningCancelResponse as FineTuningCancelResponse,
    type FineTuningEstimatePriceResponse as FineTuningEstimatePriceResponse,
    type FineTuningListCheckpointsResponse as FineTuningListCheckpointsResponse,
    type FineTuningListEventsResponse as FineTuningListEventsResponse,
    type FineTuningListMetricsResponse as FineTuningListMetricsResponse,
    type FineTuningCreateParams as FineTuningCreateParams,
    type FineTuningContentParams as FineTuningContentParams,
    type FineTuningEstimatePriceParams as FineTuningEstimatePriceParams,
    type FineTuningListMetricsParams as FineTuningListMetricsParams,
    type FineTuningModelLimitsParams as FineTuningModelLimitsParams,
    type FineTuningPreviewParams as FineTuningPreviewParams,
  };

  export {
    Images as Images,
    type ImageDataB64 as ImageDataB64,
    type ImageDataURL as ImageDataURL,
    type ImageFile as ImageFile,
    type ImageGenerateParams as ImageGenerateParams,
  };

  export { Videos as Videos, type VideoJob as VideoJob, type VideoCreateParams as VideoCreateParams };

  export {
    Audio as Audio,
    type AudioFile as AudioFile,
    type AudioSpeechStreamChunk as AudioSpeechStreamChunk,
  };

  export {
    Models as Models,
    type Model as Model,
    type ModelDtypeCount as ModelDtypeCount,
    type ModelParameters as ModelParameters,
    type ModelWeights as ModelWeights,
    type SupportedModel as SupportedModel,
    type SupportedModelDeploymentProfile as SupportedModelDeploymentProfile,
    type SupportedModelPerformanceBenchmarks as SupportedModelPerformanceBenchmarks,
    type ModelDeleteResponse as ModelDeleteResponse,
    type ModelListFilesResponse as ModelListFilesResponse,
    type ModelListRevisionsResponse as ModelListRevisionsResponse,
    type ModelsCursorPagination as ModelsCursorPagination,
    type SupportedModelsCursorPagination as SupportedModelsCursorPagination,
    type ModelCreateParams as ModelCreateParams,
    type ModelRetrieveParams as ModelRetrieveParams,
    type ModelUpdateParams as ModelUpdateParams,
    type ModelListParams as ModelListParams,
    type ModelDeleteParams as ModelDeleteParams,
    type ModelListFilesParams as ModelListFilesParams,
    type ModelListOrgScopedParams as ModelListOrgScopedParams,
    type ModelListRevisionsParams as ModelListRevisionsParams,
    type ModelListSupportedParams as ModelListSupportedParams,
  };

  export {
    Endpoints as Endpoints,
    type AbMember as AbMember,
    type DeploymentAutoscaling as DeploymentAutoscaling,
    type DeploymentMetrics as DeploymentMetrics,
    type DeploymentPlacementConfig as DeploymentPlacementConfig,
    type DeploymentStatus as DeploymentStatus,
    type Endpoint as Endpoint,
    type EndpointDeployment as EndpointDeployment,
    type EndpointDeploymentSummary as EndpointDeploymentSummary,
    type EndpointIPAllowlist as EndpointIPAllowlist,
    type EndpointTrafficSplitEntry as EndpointTrafficSplitEntry,
    type ErrorMetrics as ErrorMetrics,
    type LatencyMetrics as LatencyMetrics,
    type MetricsTimeRange as MetricsTimeRange,
    type RequestMetrics as RequestMetrics,
    type ResourceUtilization as ResourceUtilization,
    type RuntimeInfo as RuntimeInfo,
    type ScalingMetric as ScalingMetric,
    type ScalingPolicy as ScalingPolicy,
    type ScalingRules as ScalingRules,
    type ShadowAdaptiveKeyBasedSampling as ShadowAdaptiveKeyBasedSampling,
    type ShadowAdaptiveKeyBasedSamplingResponse as ShadowAdaptiveKeyBasedSamplingResponse,
    type ShadowAdaptiveUniformSampling as ShadowAdaptiveUniformSampling,
    type ShadowAdaptiveUniformSamplingResponse as ShadowAdaptiveUniformSamplingResponse,
    type ShadowEndpointSource as ShadowEndpointSource,
    type ShadowEndpointSourceResponse as ShadowEndpointSourceResponse,
    type ShadowKeyBasedSampling as ShadowKeyBasedSampling,
    type ShadowKeyBasedSamplingResponse as ShadowKeyBasedSamplingResponse,
    type ShadowSource as ShadowSource,
    type ShadowSourceResponse as ShadowSourceResponse,
    type ShadowUniformSampling as ShadowUniformSampling,
    type ShadowUniformSamplingResponse as ShadowUniformSamplingResponse,
    type ThroughputMetrics as ThroughputMetrics,
    type TimeSeriesDataPoint as TimeSeriesDataPoint,
    type TokenMetrics as TokenMetrics,
    type EndpointDeleteResponse as EndpointDeleteResponse,
    type EndpointAnalyticsResponse as EndpointAnalyticsResponse,
    type EndpointListEventsResponse as EndpointListEventsResponse,
    type EndpointsCursorPagination as EndpointsCursorPagination,
    type EndpointListEventsResponsesCursorPagination as EndpointListEventsResponsesCursorPagination,
    type EndpointCreateParams as EndpointCreateParams,
    type EndpointRetrieveParams as EndpointRetrieveParams,
    type EndpointUpdateParams as EndpointUpdateParams,
    type EndpointListParams as EndpointListParams,
    type EndpointDeleteParams as EndpointDeleteParams,
    type EndpointAnalyticsParams as EndpointAnalyticsParams,
    type EndpointListEventsParams as EndpointListEventsParams,
    type EndpointListOrgScopedParams as EndpointListOrgScopedParams,
  };

  export {
    Projects as Projects,
    type Project as Project,
    type ProjectsCursorPagination as ProjectsCursorPagination,
    type ProjectListParams as ProjectListParams,
  };

  export {
    Rerank as Rerank,
    type RerankCreateResponse as RerankCreateResponse,
    type RerankCreateParams as RerankCreateParams,
  };

  export {
    Batches as Batches,
    type BatchJob as BatchJob,
    type BatchCreateResponse as BatchCreateResponse,
    type BatchListResponse as BatchListResponse,
    type BatchCreateParams as BatchCreateParams,
  };

  export {
    Evals as Evals,
    type EvaluationJob as EvaluationJob,
    type EvalCreateResponse as EvalCreateResponse,
    type EvalListResponse as EvalListResponse,
    type EvalStatusResponse as EvalStatusResponse,
    type EvalCreateParams as EvalCreateParams,
    type EvalListParams as EvalListParams,
  };
}
