# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Mowijat (موجات): an Arabic-first digital magazine about cinema and culture. It runs on Next.js 16 (App Router, Turbopack), React 19, Tailwind v4, and shadcn/ui (radix). Content comes from a headless WordPress REST API, and Supabase handles admin auth.

## Commands

```bash
npm run dev          # dev server on http://localhost:3000
npm run build        # prebuild runs `check-all` (tsc + eslint) first, then next build
npm run type-check   # tsc --noEmit
npm run lint         # eslint (flat config in eslint.config.mjs)
npm run check-all    # type-check + lint
```

There is no test suite. A change is verified when `npm run build` passes, which also runs the type-check and lint. Keep ESLint at 0 warnings. If tsc complains about missing modules under `.next/types` after you delete a route, delete `.next/types` and `.next/dev/types`. They are generated files.

## Architecture

### Routing and i18n (next-intl)
- Every page lives under `src/app/[locale]/`. Locale config is in `src/i18n/routing.ts`, and messages are in `messages/{ar,fr}.json`. Arabic (`ar`) is the default and is served without a prefix (`localePrefix: 'as-needed'`). RTL is chosen from the locale in `src/app/[locale]/layout.tsx`.
- `routing.ts` lists `en`, but there is no `messages/en.json`, and the proxy matcher only covers `ar|fr`.
- The pages a visitor sees sit in the route group `(navigation)/`, whose layout adds the sticky LogoBar/Header and the Footer.
- Parallel routes `@auth` and `@modal` use intercepting routes (`(.)login`, `(.)articles`) to render modals. Both need `default.tsx`.
- `typedRoutes` is on. A dynamic `<Link href>` needs an object (`{ pathname: \`/articles/${id}/content\` }`) or a cast to `Route`.

### Proxy / access gate (`src/proxy.ts`)
Next 16 uses `proxy.ts` instead of `middleware.ts`. The proxy runs the Supabase session update in `src/lib/supabase/proxy.ts` first, then the next-intl middleware. **Visitors who are not logged in are redirected to `/coming-soon` on every route except `coming-soon`, `login` and `auth`.** The same redirect happens when the Supabase env vars are missing. So in local dev without a session you will only see the coming-soon page. Sign in through `/login`, whose form is in `login/admin-login-form.tsx`.

### Data layer (WordPress)
- `src/api-services/*.ts`: the server-side fetchers that pages call directly from async Server Components. Most of them `fetch(\`${process.env.BASE_URL}/posts?categories=<id>\`)` and normalize the result.
- `src/data/constant.ts`: maps sections to WordPress category IDs (news, interviews, cinema morrocan/arabe/world, cultures-arts, …).
- `src/services/post.services.ts`: `extractWpPost` / `extractWpPosts` turn raw WP JSON into a flat `{ id, title, description, date, category, image, content }`. They strip HTML, format dates as `ar-EG`, and take the image from Yoast `og_image` or Jetpack. Run any new fetcher's output through these.
- `src/lib/apiclient.ts`: an older helper with a hard-coded base URL. Some functions in `api-services/posts.ts` still use it. Prefer the `BASE_URL` env pattern.
- `src/app/[locale]/api/*`: route handlers that proxy WordPress. The pages do not call them.
- `api-services/events.ts` reads a local WordPress "tribe events" endpoint at `http://localhost/...`.
- Types: `src/types/index.ts` (app types such as `Post` and `BreadCrumbLinksType`) and `src/types/wp.types.ts`.

### Components
- `components/ui/`: shadcn primitives (`components.json`). They have local RTL tweaks, e.g. `CustomCarouselPrevious/Next` in `carousel.tsx`.
- `components/sections/`: the home and articles page sections. These are mostly async Server Components that fetch their own data.
- `components/asides/`, `interviews/`, `calendar/`: feature components. `components/layout/`: header, footer, logo. `components/ux/`: search input, breadcrumb generator, locale switcher.
- `components/font/`: the typography components (`Heading2/3/4`, `Description`, `SectionTitle`, …). Use them instead of raw heading tags.
- Fonts (Amiri, IBM Plex Sans Arabic, Lora) are set up in `src/app/[locale]/fonts.ts`.

### Conventions
- Article and post images use plain `<img>` on purpose, so `@next/next/no-img-element` is turned off. The sources are external WP hosts that are not all listed in `images.remotePatterns`, and the layouts rely on `object-cover`/absolute positioning.
- Unused variables can be prefixed with `_` to satisfy lint.
- Most UI copy is in Arabic, and the layouts assume `dir="rtl"`.

## Environment

The env vars live in `.env`, which is gitignored:
- `BASE_URL`: the WordPress REST base, e.g. `https://<host>/wp-json/wp/v2`
- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_SITE_URL`: used by `sitemap.ts`

## Docker

`next.config.ts` sets `output: "standalone"`, and the multi-stage `Dockerfile` runs `.next/standalone/server.js` as a non-root user on `0.0.0.0:3000`. `.dockerignore` excludes `.env*`, because Next copies `.env` into `.next/standalone` and it would end up in the image. That means config has to be passed explicitly:

```bash
docker build \
  --build-arg NEXT_PUBLIC_SUPABASE_URL=... \
  --build-arg NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=... \
  --build-arg NEXT_PUBLIC_SITE_URL=... \
  -t mowijat-web .
docker run -p 3000:3000 -e BASE_URL=https://<host>/wp-json/wp/v2 mowijat-web
```

`NEXT_PUBLIC_*` values are inlined at build time, and that includes the proxy. If they are missing, the gate sends every route to `/coming-soon`. `BASE_URL` is read at runtime. Keep `HOSTNAME=0.0.0.0`: if the server is bound to `127.0.0.1`, the next-intl rewrite of `/coming-soon` turns into a redirect loop.
