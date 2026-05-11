import { shopify } from './client';

const PRODUCT_FRAGMENT = `
  id
  title
  handle
  description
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
  variants(first: 20) {
    edges {
      node {
        id
        title
        availableForSale
        selectedOptions {
          name
          value
        }
        price {
          amount
          currencyCode
        }
        image {
          url
          altText
        }
      }
    }
  }
  images(first: 10) {
    edges {
      node {
        url
        altText
      }
    }
  }
`;

const productsQuery = `
{
  products(first: 20) {
    edges {
      node {
        ${PRODUCT_FRAGMENT}
      }
    }
  }
}
`;

export async function getProducts() {
  const { data, errors } = await shopify.request(productsQuery);
  if (errors) console.error('Shopify getProducts errors:', JSON.stringify(errors));
  return data?.products?.edges ?? [];
}

const productByHandleQuery = `
query getProduct($handle: String!) {
  product(handle: $handle) {
    ${PRODUCT_FRAGMENT}
  }
}
`;

export async function getProductByHandle(handle: string) {
  const { data, errors } = await shopify.request(productByHandleQuery, {
    variables: { handle },
  });
  if (errors) console.error('Shopify getProductByHandle errors:', JSON.stringify(errors));
  return data?.product ?? null;
}

const searchQuery = `
query searchProducts($query: String!) {
  search(query: $query, first: 20, types: PRODUCT) {
    edges {
      node {
        ... on Product {
          ${PRODUCT_FRAGMENT}
        }
      }
    }
  }
}
`;

export async function searchProducts(query: string) {
  const { data, errors } = await shopify.request(searchQuery, {
    variables: { query },
  });
  if (errors) console.error('Shopify searchProducts errors:', JSON.stringify(errors));
  return data?.search?.edges ?? [];
}
