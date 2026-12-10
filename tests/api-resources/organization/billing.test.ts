// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { BaseBilling } from 'together-ai/resources/organization/billing';
import { Organization } from 'together-ai/resources/organization/organization';

import Together from 'together-ai';
import { createClient, type PartialTogether } from 'together-ai/tree-shakable';

const client = new Together({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

const partialClient = createClient({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [BaseBilling],
});

const parentPartialClient = createClient({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [Organization],
});

const runTests = (client: PartialTogether<{ organization: { billing: BaseBilling } }>) => {
  test('listUsage', async () => {
    const responsePromise = client.organization.billing.listUsage();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('listUsage: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.organization.billing.listUsage(
        {
          after: 'after',
          granularity: 'day',
          limit: 1,
          month: '7321-06',
          prorate_fixed_spend: true,
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Together.NotFoundError);
  });
};
describe('resource billing', () => runTests(client));
describe('resource billing (tree shakable, base)', () => runTests(partialClient));
describe('resource billing (tree shakable, subresource)', () => runTests(parentPartialClient));
