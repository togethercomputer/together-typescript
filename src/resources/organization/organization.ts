// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as BillingAPI from './billing';
import { BaseBilling, Billing, BillingListUsageParams } from './billing';
import * as UsageAPI from './usage/usage';
import {
  BaseUsage,
  BillingUsageLineItem,
  BillingUsageReport,
  BillingUsageWindow,
  FixedBillingLineItem,
  Usage,
  UsageBillingLineItem,
} from './usage/usage';

export class BaseOrganization extends APIResource {
  static override readonly _key: readonly ['organization'] = Object.freeze(['organization'] as const);
}
export class Organization extends BaseOrganization {
  billing: BillingAPI.Billing = new BillingAPI.Billing(this._client);
  usage: UsageAPI.Usage = new UsageAPI.Usage(this._client);
}

Organization.Billing = Billing;
Organization.BaseBilling = BaseBilling;
Organization.Usage = Usage;
Organization.BaseUsage = BaseUsage;

export declare namespace Organization {
  export {
    Billing as Billing,
    BaseBilling as BaseBilling,
    type BillingListUsageParams as BillingListUsageParams,
  };

  export {
    Usage as Usage,
    BaseUsage as BaseUsage,
    type BillingUsageLineItem as BillingUsageLineItem,
    type BillingUsageReport as BillingUsageReport,
    type BillingUsageWindow as BillingUsageWindow,
    type FixedBillingLineItem as FixedBillingLineItem,
    type UsageBillingLineItem as UsageBillingLineItem,
  };
}
