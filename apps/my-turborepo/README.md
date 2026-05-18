# Gimme Webstore — Turborepo

Monorepo for shared packages and utilities used across the Gimme headless Shopify project.

## Tech Stack

- **Turborepo** (build orchestration, caching)
- **Next.js** (app templates)
- **TypeScript 5**
- **ESLint 9 + Prettier**

## Structure

```
my-turborepo/
├── apps/
│   ├── docs/       # Documentation app (Next.js)
│   └── web/        # Web app template (Next.js)
├── packages/
│   ├── ui/         # Shared React component library (@repo/ui)
│   ├── eslint-config/   # Shared ESLint configs (@repo/eslint-config)
│   └── typescript-config/ # Shared tsconfig presets (@repo/typescript-config)
├── turbo.json      # Turborepo pipeline config
└── package.json    # Workspace root
```

## Shared Packages

| Package                   | Purpose                                        |
| ------------------------- | ---------------------------------------------- |
| `@repo/ui`                | Reusable React components (Button, Card, Code) |
| `@repo/eslint-config`     | ESLint configs for Next.js and React           |
| `@repo/typescript-config` | Shared TypeScript compiler options             |

## Getting Started

```bash
# Install all dependencies
npm install

# Run all apps in dev mode
npm run dev

# Build all apps and packages
npm run build

# Lint all packages
npm run lint
```

## Scripts

| Command               | Description                 |
| --------------------- | --------------------------- |
| `npm run dev`         | Start all apps in parallel  |
| `npm run build`       | Build all apps and packages |
| `npm run lint`        | Lint all packages           |
| `npm run format`      | Format code with Prettier   |
| `npm run check-types` | Type-check all packages     |

## Filtering

Run commands for specific apps:

```bash
npx turbo dev --filter=web
npx turbo build --filter=docs
```

## Requirements

- Node.js >= 18
- npm 11+
