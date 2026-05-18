import { createStorefrontApiClient } from '@shopify/storefront-api-client';

export const shopify = createStorefrontApiClient({
  storeDomain: `https://${process.env.SHOPIFY_STORE_DOMAIN!}`,
  apiVersion: '2025-07',
  publicAccessToken:
    process.env.SHOPIFY_API_ACCESS_TOKEN!,
});
