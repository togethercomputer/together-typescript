// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as UsageAPI from './usage/usage';
import { BillingUsageWindowsCursorPagination } from './usage/usage';
import { CursorPagination, type CursorPaginationParams, PagePromise } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';

export class BaseBilling extends APIResource {
  static override readonly _key: readonly ['organization', 'billing'] = Object.freeze([
    'organization',
    'billing',
  ] as const);

  /**
   * Returns an organization's billing usage for a month as cost-annotated line items
   * grouped into time windows. Finalized windows are returned through the end of
   * yesterday at daily granularity, or the last completed hour at hourly granularity
   * (UTC). The organization is derived from the authenticated credential. Accepts
   * organization-scoped API keys and CLI sessions for organization admins;
   * project-scoped API keys cannot access this report.
   */
  listUsage(
    query: BillingListUsageParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<BillingUsageWindowsCursorPagination, UsageAPI.BillingUsageWindow> {
    return this._client.getAPIList('/v1/org/billing/usage', CursorPagination<UsageAPI.BillingUsageWindow>, {
      query,
      ...options,
    });
  }
}
export class Billing extends BaseBilling {}

export interface BillingListUsageParams extends CursorPaginationParams {
  /**
   * Time window size for rows. 'hour' returns ~24x more rows than 'day'.
   */
  granularity?: 'day' | 'hour';

  /**
   * Billing month in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) `YYYY-MM`
   * format. Defaults to the current month, which returns data through yesterday
   * (daily) or the last completed hour (hourly).
   */
  month?: string;

  /**
   * Spread fixed commitment spend evenly across the windows of its billing period.
   * When false, fixed spend appears in the window it was billed in.
   */
  prorate_fixed_spend?: boolean;
}

export declare namespace Billing {
  export { type BillingListUsageParams as BillingListUsageParams };
}

export { type BillingUsageWindowsCursorPagination };
