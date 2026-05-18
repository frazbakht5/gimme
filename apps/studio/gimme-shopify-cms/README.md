# Gimme Shopify CMS (Sanity Studio)

Sanity Studio for managing content that powers the Gimme headless storefront. Provides a visual editing interface for marketing and editorial content that sits alongside Shopify commerce data.

## Tech Stack

- **Sanity Studio v5**
- **React 19**
- **TypeScript 5**
- **Styled Components**

## Schemas

| Schema     | Purpose                                       |
| ---------- | --------------------------------------------- |
| `homepage` | Hero section content (title, subtitle, image) |

## Project Details

- **Project ID:** `nyo5smgw`
- **Dataset:** `production`
- **Studio URL (local):** [http://localhost:3333](http://localhost:3333)

## Getting Started

```bash
# Install dependencies
npm install

# Start Sanity Studio
npm run dev
```

Open [http://localhost:3333](http://localhost:3333) and log in with your Sanity account.

## Scripts

| Command          | Description                     |
| ---------------- | ------------------------------- |
| `npm run dev`    | Start local studio              |
| `npm run build`  | Build studio for deployment     |
| `npm run deploy` | Deploy studio to Sanity hosting |

## Content Workflow

1. Open Sanity Studio at `localhost:3333`
2. Create/edit Homepage document (Hero Title, Subtitle, Image)
3. Publish changes
4. Content is fetched by the storefront via Sanity Content API

## Adding New Schemas

1. Create a new schema file in `schemaTypes/` (e.g. `navigation.ts`)
2. Register it in `schemaTypes/index.ts`
3. Restart the studio

## Deployment

```bash
# Deploy to Sanity-hosted studio
npm run deploy
```

Manage project at [sanity.io/manage](https://www.sanity.io/manage).
