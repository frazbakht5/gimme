import { shopify } from './client';

const collectionsQuery = `
{
  collections(first: 20) {
    edges {
      node {
        id
        title
        handle
        description
        image {
          url
          altText
        }
      }
    }
  }
}
`;

export async function getCollections() {
  const { data, errors } = await shopify.request(collectionsQuery);
  if (errors) console.error('Shopify getCollections errors:', JSON.stringify(errors));
  return data?.collections?.edges ?? [];
}

const collectionByHandleQuery = `
query getCollection($handle: String!) {
  collection(handle: $handle) {
    id
    title
    handle
    description
    image {
      url
      altText
    }
    products(first: 50) {
      edges {
        node {
          id
          title
          handle
          featuredImage {
            url
            altText
          }
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
        }
      }
    }
  }
}
`;

export async function getCollectionByHandle(handle: string) {
  const { data, errors } = await shopify.request(collectionByHandleQuery, {
    variables: { handle },
  });
  if (errors) console.error('Shopify getCollectionByHandle errors:', JSON.stringify(errors));
  return data?.collection ?? null;
}
