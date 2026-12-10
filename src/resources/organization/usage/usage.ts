// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as CostsAPI from './costs';
import { BaseCosts, CostListParams, Costs } from './costs';
import { CursorPagination } from '../../../core/pagination';

export class BaseUsage extends APIResource {
  static override readonly _key: readonly ['organization', 'usage'] = Object.freeze([
    'organization',
    'usage',
  ] as const);
}
export class Usage extends BaseUsage {
  costs: CostsAPI.Costs = new CostsAPI.Costs(this._client);
}

export type BillingUsageWindowsCursorPagination = CursorPagination<BillingUsageWindow>;

/**
 * A billing usage line item. The `type` field indicates which fields are present.
 */
export type BillingUsageLineItem = UsageBillingLineItem | FixedBillingLineItem;

/**
 * Paginated billing usage for one organization and month.
 */
export interface BillingUsageReport {
  /**
   * Billing month (YYYY-MM).
   */
  billing_period: string;

  /**
   * Currency of the reported costs. Always `USD`.
   */
  currency: 'USD';

  /**
   * Time windows containing usage line items.
   */
  data: Array<BillingUsageWindow>;

  /**
   * Start of the earliest time window with usage in the month (UTC, ISO 8601); null
   * when the month has no usage.
   */
  earliest_window_start: string | null;

  /**
   * Exclusive end of the latest time window with usage in the month (UTC, ISO 8601);
   * null when the month has no usage. Describes the whole month, not the current
   * page.
   */
  latest_window_end: string | null;

  /**
   * Opaque cursor for the next page; null when this is the last page.
   */
  next_cursor: string | null;

  /**
   * Object type. Always `list`.
   */
  object: 'list';

  /**
   * ID of the organization the report belongs to.
   */
  organization_id: string;
}

/**
 * Usage line items for one time window.
 */
export interface BillingUsageWindow {
  /**
   * Day this window covers (UTC, YYYY-MM-DD). Present for both granularities.
   */
  date: string;

  /**
   * Window end (UTC, ISO 8601), exclusive. Start of the next day (daily) or hour
   * (hourly).
   */
  end_time: string;

  /**
   * Usage line items in this time window.
   */
  line_items: Array<BillingUsageLineItem>;

  /**
   * Window start (UTC, ISO 8601). Start of the day (daily) or hour (hourly).
   */
  start_time: string;
}

/**
 * A fixed commitment charge in a billing window, such as a reservation.
 */
export interface FixedBillingLineItem {
  /**
   * Resource identifiers for attribution, varying by product.
   */
  attributes: { [key: string]: string };

  /**
   * Total cost for this line item in USD as a decimal string.
   */
  cost: string;

  /**
   * Rate-determining dimensions (varies by product). Passthrough from Metronome
   * pricing group values.
   */
  pricing_dimensions: { [key: string]: string };

  /**
   * Metronome product name (e.g. 'Serverless Inference - Input Tokens').
   */
  product_name: string;

  /**
   * A fixed commitment charge, such as a reservation.
   */
  type: 'fixed';

  /**
   * Credit covering this usage. Omitted for uncovered usage.
   */
  applied_credit?: FixedBillingLineItem.AppliedCredit;

  /**
   * True when the line item is one window's share of a fixed commitment spread
   * across its billing period.
   */
  prorated?: boolean;
}

export namespace FixedBillingLineItem {
  /**
   * Credit covering this usage. Omitted for uncovered usage.
   */
  export interface AppliedCredit {
    /**
     * Kind of credit covering this line item.
     */
    type: 'PREPAID' | 'POSTPAID' | 'CREDIT';
  }
}

/**
 * Metered spend in a billing window.
 */
export interface UsageBillingLineItem {
  /**
   * Resource identifiers for attribution, varying by product.
   */
  attributes: { [key: string]: string };

  /**
   * Total cost for this line item in USD as a decimal string.
   */
  cost: string;

  /**
   * Rate-determining dimensions (varies by product). Passthrough from Metronome
   * pricing group values.
   */
  pricing_dimensions: { [key: string]: string };

  /**
   * Metronome product name (e.g. 'Serverless Inference - Input Tokens').
   */
  product_name: string;

  /**
   * Total usage for the window in the product's native unit (GPU-hours, tokens, ...)
   * as a decimal string.
   */
  quantity: string;

  /**
   * Metered spend.
   */
  type: 'usage';

  /**
   * Per-unit price in USD as a decimal string.
   */
  unit_price: string;

  /**
   * Credit covering this usage. Omitted for uncovered usage.
   */
  applied_credit?: UsageBillingLineItem.AppliedCredit;
}

export namespace UsageBillingLineItem {
  /**
   * Credit covering this usage. Omitted for uncovered usage.
   */
  export interface AppliedCredit {
    /**
     * Kind of credit covering this line item.
     */
    type: 'PREPAID' | 'POSTPAID' | 'CREDIT';
  }
}

Usage.Costs = Costs;
Usage.BaseCosts = BaseCosts;

export declare namespace Usage {
  export {
    type BillingUsageLineItem as BillingUsageLineItem,
    type BillingUsageReport as BillingUsageReport,
    type BillingUsageWindow as BillingUsageWindow,
    type FixedBillingLineItem as FixedBillingLineItem,
    type UsageBillingLineItem as UsageBillingLineItem,
  };

  export { Costs as Costs, BaseCosts as BaseCosts, type CostListParams as CostListParams };
}
