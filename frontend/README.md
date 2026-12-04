# Melete Wellness website

The public website for Melete Wellness, built with Next.js (App Router) and deployed on Vercel.

## Getting started

```bash
cp .env.example .env.local   # then fill in the real values
npm install
npm run dev                  # http://localhost:3000
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Local development server |
| `npm run build` | Production build (also type-checks) |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint the source code |

## Environment variables

Set these in `.env.local` locally and in Vercel → Project → Settings → Environment Variables.
They are server-only and never sent to the browser.

| Name | Purpose |
|---|---|
| `COUNSELLOR_API_BASE_URL` | Counsellor API host, e.g. `https://backend.meletewellness.com` |
| `COUNSELLOR_API_AUTH_KEY` | Counsellor API auth key |

See [ARCHITECTURE.md](ARCHITECTURE.md) for the folder structure and coding rules.
