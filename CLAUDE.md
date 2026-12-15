# CLAUDE.md — Asha (GlobalNurse)

Read this before making any change in this repo.

## Who you are helping
The owner of this project is **not a developer** and does not use VS Code or a terminal.
They work through Claude (claude.ai/code and a claude.ai Project), GitHub, Vercel and Sanity Studio in the browser.

- Explain what you will change in plain, simple language before you change it.
- Keep each change small and focused. Do not touch code that is unrelated to the request.
- Always end with: what changed, and how to check it (the Vercel Preview link on the pull request).
- If a request is really a **content** change (text, articles, images, products, categories),
  tell the owner to do it in **Sanity Studio** instead of changing code.

## What the project is
Asha / **GlobalNurse** is a nursing platform with three sections:

| Section | Pages | Data |
|---|---|---|
| Guidance (articles) | `/guidance`, `/guidance/[slug]`, `/guidance/career-paths`, `/guidance/international-nursing`, `/guidance/wellbeing` | Sanity, read-only |
| Community (forum) | `/community`, `/community/[slug]`, `/community/new` | Sanity; written via `POST /api/discussions` and `POST /api/replies` |
| Shop | `/shop`, `/shop/[slug]` | Sanity, read-only |

Other pages: `/`, `/about`, `/login`, `/[slug]` (CMS pages), `robots.ts`, `sitemap.ts`.

## Stack
- **Next.js 16** (App Router, Turbopack), React, TypeScript, Tailwind CSS
- **Sanity** CMS — project ID `4fnznls9`, dataset `production`
  - Schemas: `sanity/schemas/` (article, category, page, home, discussion, product) and `sanity/sections/`
  - Read client: `lib/sanity.client.ts` (`sanityClient`, CDN, has safe fallbacks for project ID / dataset / API version)
  - GROQ queries: `lib/queries.ts`; images: `urlFor()` in `lib/sanity.image.ts`
  - Write client lives inside the API routes and uses `SANITY_API_WRITE_TOKEN`
- **Auth**: custom email/password via `app/api/auth/[...nextauth]/route.ts` and `auth.config.ts` (cookie named `user`)
- **Hosting**: Vercel, production URL **https://asha-nurse.vercel.app**
- Package manager: **npm** (`.npmrc` has `legacy-peer-deps=true`)

## Languages (i18n) — English, Somali, Arabic
The site has three languages: `en`, `so` (Somali) and `ar` (Arabic). The visitor picks one in the header; the choice is kept in `contexts/LanguageContext.tsx` (saved in localStorage as `globalnurse_language`).

- **Interface text** (menus, buttons, headings, hero text, footer) lives in **`lib/translations.ts`**, with one block per language (`en`, `so`, `ar`). When you add or change a text key, update **all three** blocks with the same key. Never hard-code visible text in components — use the translation keys.
- **Article content** is translated in **Sanity**, not in code: articles have fields like `title_so`, `title_ar`, `excerpt_so`, `excerpt_ar`, `soContent`, `arContent`. `lib/i18n.ts` (`resolveArticleLocalization`) picks the right language and falls back to English when a translation is empty.
- Arabic is a right-to-left language — check layout when changing Arabic text or components.
- The Azure-based auto-translation (`lib/translate.ts`, `/api/articles/translate`) is **not in use**; no Azure keys are set. Do not wire it up unless the owner asks.

## Next.js conventions used here
- `params` and `searchParams` are Promises — always `await` them.
- Pages are async server components; add `"use client"` only for interactive parts.
- Sanity slugs are always `slug.current`.
- See `.github/copilot-instructions.md` for more detail on architecture.

## Git workflow (always follow)
- The main branch is **`master`** (not `main`). Never push directly to `master`.
- Create a new branch for every change, e.g. `feature/short-description` or `fix/short-description`.
- Before opening a pull request, run `npm install` and **`npm run build`** — it must pass.
- Open a pull request into `master`. Vercel builds a **Preview** for it; the owner checks the Preview and merges.
- Merging into `master` deploys to production automatically.

## Secrets and environment variables
- **Never** commit `.env`, `.env.local` or any key/token. They are in `.gitignore`.
- Never print secret values in chat, code, logs or pull requests.
- All real values live in **Vercel → Project → Settings → Environment Variables**.

| Variable | Secret? | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | no (`4fnznls9`) | Sanity project |
| `NEXT_PUBLIC_SANITY_DATASET` | no (`production`) | Sanity dataset |
| `NEXT_PUBLIC_SANITY_API_VERSION` | no (`2024-01-01`) | Sanity API version |
| `NEXT_PUBLIC_SITE_URL` | no | Live site URL, used for sitemap/links |
| `SANITY_API_WRITE_TOKEN` | **yes** | Lets the site create community posts/replies and users |
| `AZURE_TRANSLATOR_KEY`, `AZURE_TRANSLATOR_ENDPOINT`, `AZURE_TRANSLATOR_REGION` | **yes** (key) | Not set — unused auto-translation feature |

The build works without the secret variables (fallbacks exist), so `npm run build` can be run in the cloud without keys.

## Build settings (do not change without a reason)
`vercel.json` installs with `npm install --include=dev` (TypeScript is a devDependency and is needed to read `next.config.ts`) and builds with `npm run build`.

## Things to avoid
- Do not run `npm audit fix --force` — it upgrades packages in breaking ways.
- Do not upgrade Next.js, React or Sanity major versions unless the owner asks for it.
- Do not delete or rename Sanity schema fields that already hold content — existing content would disappear from the site.
