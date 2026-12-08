# Melete Wellness website: architecture guide

Next.js (App Router) running in **server mode on Vercel**. Pages are React Server
Components by default; only interactive pieces are client components.

## Folder structure

```
src/
  app/                 Routes only. Thin: read params → call a service → compose components.
  server/              Server-only code (imports "server-only"; never reaches the browser).
    config/env.ts        Reads and validates environment variables.
    http/http-client.ts  IHttpClient + FetchHttpClient (base URL, auth header, timeout, caching).
    repositories/        Data access: one repository per external resource. Returns raw DTOs.
    services/            Business logic. Maps DTOs → app models (see *.mapper.ts).
    container.ts         Composition root: wires everything with constructor injection.
  features/<name>/     Everything for one feature: types.ts, lib/, components/.
  components/
    ui/                  Low-level primitives (button, card, accordion, separator).
    shared/              Reusable building blocks used by many pages (Section, SectionHeading,
                         PageHeader, Container, Reveal, Pagination, EmptyState, StoreButtons, …).
    layouts/             Navbar, mobile menu, footer, site shell.
    <area>/              Page-specific sections (sections/, gallery/, user/about/, …).
  content/             Static copy and lists (text, icons, links) used by sections.
  config/site.ts       Site name, URLs, ROUTES, NAV_LINKS. Never hard-code these.
  hooks/               Reusable client hooks.
  lib/                 Small pure helpers (cn, formatRupees, theme tokens).
```

## Data flow and dependency injection

```
page.tsx → getContainer().counsellorService   (ICounsellorService)
             → CounsellorRepository            (ICounsellorRepository)
               → FetchHttpClient                (IHttpClient)
                 → {{base_url}}/api/external/…
```

- Each layer depends on an **interface**, receives its dependency through the
  **constructor**, and is created in `server/container.ts` only.
- To add a new API: DTO types → repository (+ interface) → service (+ mapper) →
  register in `container.ts` → use from a page.
- To test a service, pass a fake repository to its constructor.
- Optional sections (e.g. the home page experts) call `tryService(c => …)`, which
  returns `null` instead of throwing, so a missing env var or API outage never breaks the page or the build.

## Rules

1. **Max 200 lines per file.** Split by responsibility: one component per file;
   move data into `content/`, helpers into `lib/`, logic into hooks.
2. **Server first.** Add `"use client"` only when a component needs state, effects,
   event handlers or browser APIs. Keep client components small (leaf "islands").
3. **No secrets in the browser.** Server-only env vars have no `NEXT_PUBLIC_` prefix.
4. **Use the design tokens**: `bg-brand`, `text-brand-dark`, `bg-brand-soft`,
   `bg-brand-mist`, `text-ink`, `text-ink/70`. Avoid raw hex codes in new code.
5. **Reuse before you write**: `Section`, `SectionHeading`, `PageHeader`, `Container`,
   `Reveal`, `StoreButtons`, `EmptyState`, `Pagination`, `ui/button` (`buttonVariants`).
6. **Animations**: use `<Reveal>` (CSS + IntersectionObserver) instead of
   framer-motion for simple fade-ups. framer-motion is heavy; keep it for complex motion only.
7. **Images**: use `next/image` with explicit `width`/`height` or `fill` + `sizes`.
   Local paths start with `/`. Remote hosts must be listed in `next.config.ts`.
8. **Links**: internal links use `next/link` and `ROUTES` from `config/site.ts`.
9. **Naming**: files `kebab-case.tsx`, components `PascalCase`, hooks `use-*.ts`.
10. **Metadata**: every page exports `metadata` (or `generateMetadata`) with a
    title, description and canonical URL.

## Environment variables

| Name | Where | Purpose |
|---|---|---|
| `COUNSELLOR_API_BASE_URL` | `.env.local` and Vercel | e.g. `https://backend.meletewellness.com` |
| `COUNSELLOR_API_AUTH_KEY` | `.env.local` and Vercel | The API's `AUTHKEY` (server-only) |
| `IOS_APP_IDS` | Vercel | iOS app ID(s) `TEAMID.bundle.id` for Universal Links |
| `ANDROID_SHA256_CERT_FINGERPRINTS` | Vercel | Android signing-key SHA-256 fingerprint(s) for App Links |

App links: `/.well-known/apple-app-site-association` and `/.well-known/assetlinks.json`
are built from these (see `src/server/app-links.ts`) and return 404 until they are set.

Copy `.env.example` to `.env.local` to run locally.

## Scripts

```
npm run dev     # local development on http://localhost:3000
npm run build   # production build (also type-checks)
npm run lint
```
