import { shopify } from './client';

const productsQuery = `
{
  products(first: 10) {
    edges {
      node {
        id
        title
        handle
        featuredImage {
          url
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
`;

export async function getProducts() {
  const response = await shopify.request(productsQuery);

  return response.data.products.edges;
}
