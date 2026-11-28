# shieldgate_web

Website for [ShieldGate](https://github.com/GnasValluk/shieldgate) — a Windows tool that
cleans USB viruses off removable drives and repairs what they leave behind on the PC.

The site is a Next.js App Router project with two locales (`/vi`, `/en`), no CMS, and no
client-side data fetching. All copy lives in TypeScript dictionaries so it stays type-checked
and in sync between languages.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, Cache Components) |
| UI | React 19, Tailwind CSS 4 |
| Language | TypeScript, strict |
| Fonts | Inter + JetBrains Mono via `next/font` |
| Deploy | Any Node host (Vercel, Docker, `next start`) |

No analytics, no tracking scripts, no third-party embeds.

## Getting started

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL
npm run dev
```

Open <http://localhost:3000> — the proxy redirects to `/vi` or `/en` based on the
`NEXT_LOCALE` cookie and the `Accept-Language` header.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on port 3000 |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run check` | Lint + typecheck + build, the same order CI runs |

## Project layout

```
src/
  app/
    [locale]/
      layout.tsx          root layout: fonts, metadata, header/footer
      page.tsx            landing page + SoftwareApplication JSON-LD
      download/page.tsx   download, requirements, checksum, CLI reference
      changelog/page.tsx  release notes
      privacy/page.tsx    data handling, VirusTotal opt-in, named pipe
      not-found.tsx       localized 404
    sitemap.ts robots.ts manifest.ts
  components/             header, footer, gallery, FAQ, icons, UI primitives
  content/                vi.ts / en.ts dictionaries + shared types
  lib/                    i18n helpers, site constants
  proxy.ts                locale detection and redirect
public/
  screenshots/            app screenshots used on the landing page
  og.png                  social preview (1200×630)
```

### Editing copy

1. Add the field to `src/content/types.ts`.
2. Fill it in for both `src/content/vi.ts` and `src/content/en.ts`.
3. Use it from the page.

The `Content` type is shared by both dictionaries, so a missing English string fails
`npm run typecheck` instead of shipping half-translated.

### Adding a page

Create `src/app/[locale]/<route>/page.tsx`, export `generateMetadata` with a canonical URL
and `alternates.languages` for both locales, and add the path to `src/app/sitemap.ts`.

## Environment

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production | Canonical origin for metadata, `sitemap.xml`, `robots.txt` and JSON-LD. Falls back to `http://localhost:3000`. |

## Deploy

```bash
npm ci
npm run build
NEXT_PUBLIC_SITE_URL=https://your-domain npm start
```

Set `NEXT_PUBLIC_SITE_URL` at build time so canonical URLs and the sitemap point at the real
domain. The proxy needs a Node runtime, so static export (`output: "export"`) is not used.

## License

MIT. ShieldGate itself is MIT as well: <https://github.com/GnasValluk/shieldgate>.
