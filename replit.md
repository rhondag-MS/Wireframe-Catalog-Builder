# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   └── api-server/         # Express API server
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers; `src/routes/health.ts` exposes `GET /health` (full path: `/api/health`)
- Depends on: `@workspace/db`, `@workspace/api-zod`
- `pnpm --filter @workspace/api-server run dev` — run the dev server
- `pnpm --filter @workspace/api-server run build` — production esbuild bundle (`dist/index.cjs`)
- Build bundles an allowlist of deps (express, cors, pg, drizzle-orm, zod, etc.) and externalizes the rest

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL. Exports a Drizzle client instance and schema models.

- `src/index.ts` — creates a `Pool` + Drizzle instance, exports schema
- `src/schema/index.ts` — barrel re-export of all models
- `src/schema/<modelname>.ts` — table definitions with `drizzle-zod` insert schemas (no models definitions exist right now)
- `drizzle.config.ts` — Drizzle Kit config (requires `DATABASE_URL`, automatically provided by Replit)
- Exports: `.` (pool, db, schema), `./schema` (schema only)

Production migrations are handled by Replit when publishing. In development, we just use `pnpm --filter @workspace/db run push`, and we fallback to `pnpm --filter @workspace/db run push-force`.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec (`openapi.yaml`) and the Orval config (`orval.config.ts`). Running codegen produces output into two sibling packages:

1. `lib/api-client-react/src/generated/` — React Query hooks + fetch client
2. `lib/api-zod/src/generated/` — Zod schemas

Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec (e.g. `HealthCheckResponse`). Used by `api-server` for response validation.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client from the OpenAPI spec (e.g. `useHealthCheck`, `healthCheck`).

### `artifacts/layout-catalog` (`@workspace/layout-catalog`)

Website Layout Catalog — a React + Vite frontend-only app for browsing and comparing website layout designs. Built from analyzing the Maple Hotel wireframe site.

- Catalog page at `/` shows all pages and their layout versions as browsable cards
- Preview pages at `/preview/:pageId/:versionId` render full layout recreations
- Layout data defined in `src/data/layouts.ts`
- Layout components organized under `src/layouts/` with shared wrappers in `src/layouts/shared/`
- About & Amenities has 6 design versions named after Milestone Signature themes in `src/layouts/about-amenities/`:
  - `AspenSignature.tsx` — Dark navy header (#1B2A4A), "Hotel ESCAPE" serif logo left, 7 nav links (Our Hotel/Rooms/Specials/Meetings/Weddings/Explore Nearby/Gallery) + phone right, no CTA; dark olive green footer with Hotel Escape branding + address + social icons left, newsletter signup + red Submit button right, bottom nav bar; boutique storytelling body with numbered chapters
  - `MapleSignature.tsx` — Transparent overlay header on hero, "MADEUP hotel" Playfair serif left, 7 nav + phone + red "BOOK NOW" CTA; 4-col dark footer; classic resort luxury body
  - `MahoganySignature.tsx` — White header with hamburger menu + ROOMS/SPECIALS/GALLERY left, centered "Hotel Escape" serif logo, phone + dark green "BOOK NOW" CTA right, gold gradient line; immersive full-bleed hero; staggered 7-image grid
  - `RedwoodSignature.tsx` — White/95 backdrop header, "MADEUP Hotel" Playfair left, 7 nav links + 59°F + phone right (no CTA button); inline booking bar at hero bottom with gold "BOOK YOUR STAY"; minimalist body
  - `RosewoodSignature.tsx` — White header with "MADEUP Hotel" Playfair logo left, 7 nav links (Our Hotel/Your Stay/Dining/Weddings & Groups/Gallery/Explore/Specials) center, gold phone number + bordered "CHECK AVAILABILITY" CTA right; no booking widget; about text section below hero; magazine grid body with filter tabs; purple "View All ADA Rooms" CTA in accessibility section; dark charcoal footer (#2D3038) with subtle cross texture, logo+address+social left, newsletter signup right, bottom nav bar with legal links; all images/cards have square corners (no border-radius)
  - `WalnutSignature.tsx` — Top bar with phone left + "MADEUP hotel" centered + "CHECK AVAILABILITY"; nav: ROOMS & SUITES + 6 more links; city skyline hero; centered serif body
- All themes use "MADEUP hotel/HOTEL" branding (not "Maple")
- Home page has 1 signature theme version in `src/layouts/home/` (MapleSignature) — earth-tone color palette (cream #E8E5D4, sage #A1A08E, dark olive #4F5243, brown #6B5040, black #0A0A0A); full-page design with dark header, olive nav bar, hero slideshow with booking widget, highlights strip, adventure cards, featured offer, rooms & suites, events (weddings/meetings), dining, Instagram gallery, Monterey explore section, upcoming events, FAQ accordion, testimonials carousel, blogs, newsletter, and full footer; modeled after the reference wireframe at maple-2024.web4cms.milestoneinternet.info
- Legacy About & Amenities layouts in `src/layouts/v1-original/` and `src/layouts/v2-modern/` (no longer used in catalog)
- Contact & Location has 6 signature theme versions in `src/layouts/contact-location/` (AspenSignature, MapleSignature, MahoganySignature, RedwoodSignature, RosewoodSignature, WalnutSignature) — each matches its theme's header, footer, colors, and typography; content includes contact info, department directory, map placeholder, contact form, and directions/hours
- Our Story has 6 signature theme versions in `src/layouts/our-story/` (AspenSignature, MapleSignature, MahoganySignature, RedwoodSignature, RosewoodSignature, WalnutSignature) — each matches its theme; content includes origin story, values, milestones/timeline, leadership team, and looking forward sections
- Golf (Overview) has 6 signature theme versions in `src/layouts/golf/` (AspenSignature, MapleSignature, MahoganySignature, RedwoodSignature, RosewoodSignature, WalnutSignature) — each matches its theme; content includes course overview/stats, feature sections (instruction, pro shop, 19th hole), golf packages, and amenities; "Overview" tab active
- Golf Course has 6 signature theme versions in `src/layouts/golf-course/` (AspenSignature, MapleSignature, MahoganySignature, RedwoodSignature, RosewoodSignature, WalnutSignature) — each matches its theme; content includes "Course Tour" intro section with CTA, an interactive course map that uses canvas-based pixel compositing to blend photographic aerial textures (`public/golf-course-aerial.png`) over the original illustrated map (`public/golf-course-map.png`) for a photorealistic look while preserving the exact course layout and 18 hole marker positions; markers are transparent buttons with hover tooltips (par/yardage) and glow effects; clicking opens a modal with drone video thumbnail + hole details (par, handicap, yards, description, "View Scorecard" link); shared components in `src/layouts/golf-course/shared/` (CourseMap.tsx with canvas compositing, HoleModal.tsx, holeData.ts with hole positions/data); "Golf Course" tab active
- Other subpages (FAQs, Pet Friendly, Accessibility, Email Offers, Business Travel, Spa) only have the "Original Wireframe" version that embeds the source wireframe site
- Uses lucide-react for icons, Tailwind CSS for styling
- Preview toolbar allows switching between versions and linking back to original wireframe
- No backend dependencies

### `scripts` (`@workspace/scripts`)

Utility scripts package. Each script is a `.ts` file in `src/` with a corresponding npm script in `package.json`. Run scripts via `pnpm --filter @workspace/scripts run <script>`. Scripts can import any workspace package (e.g., `@workspace/db`) by adding it as a dependency in `scripts/package.json`.
