# Gimme Storefront

Headless Shopify storefront built with Next.js, powered by Sanity CMS for content management.

## Tech Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **TypeScript 5**
- **Tailwind CSS 4**
- **Shopify Storefront GraphQL API** (v2025-07)
- **Sanity CMS** (next-sanity, @sanity/image-url)

## Features

- Product listing, detail pages with variant selection
- Collection browsing and filtering
- Product search
- Cart (create, add, update, remove items) with slide-out drawer
- Shopify-hosted checkout handoff
- CMS-driven homepage hero (Sanity)
- Responsive design with dark mode
- Server actions for cart mutations
- Optimized images via `next/image`

## Project Structure

```
storefront/
├── app/                  # Next.js App Router pages
│   ├── page.tsx          # Homepage (Sanity hero + featured products)
│   ├── products/         # /products and /products/[handle]
│   ├── collections/      # /collections and /collections/[handle]
│   └── search/           # /search?q=...
├── components/           # Reusable UI components
│   ├── Header.tsx        # Navigation bar
│   ├── CartProvider.tsx  # Cart context provider
│   ├── CartDrawer.tsx    # Slide-out cart
│   ├── ProductCard.tsx   # Product grid card
│   ├── ProductVariantSelector.tsx
│   ├── AddToCart.tsx     # Add to cart button
│   └── SearchForm.tsx    # Search input
├── lib/
│   ├── shopify/          # Shopify API layer
│   │   ├── client.ts     # Storefront API client
│   │   ├── products.ts   # Product queries
│   │   ├── collections.ts # Collection queries
│   │   ├── cart.ts       # Cart mutations
│   │   └── actions.ts    # Server actions
│   └── sanity/           # Sanity CMS layer
│       ├── client.ts     # Sanity client
│       ├── homepage.ts   # Homepage content fetch
│       └── image.ts      # Image URL builder
└── .env.local            # Environment variables
```

## Environment Variables

```env
SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
SHOPIFY_STOREFRONT_ACCESS_TOKEN=shpss_xxx
SHOPIFY_API_ACCESS_TOKEN=your_public_storefront_token
SHOPIFY_API_KEY=your_api_key

NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-05-01
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start dev server (Turbopack) |
| `npm run build` | Production build             |
| `npm run start` | Start production server      |
| `npm run lint`  | Run ESLint                   |

## Deployment

Deploy on [Vercel](https://vercel.com) — add environment variables in the Vercel dashboard and push to your connected Git repo.
