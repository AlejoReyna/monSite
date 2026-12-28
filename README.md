# Alexis Reyna — Portfolio

- **Live:** https://alexisrs.dev
- **Stack:** Next.js 16 (App Router, Webpack for local development) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion

A bilingual (EN/ES) portfolio built as a full-screen, swipe-driven "desktop." The home page is a sequence of panels you move through with the wheel or a swipe, each one a mini case study, plus a draggable AI chat terminal that answers questions about my work.

---

## Getting started

```bash
npm install
npm run dev -- --allow-server  # deliberate local startup; http://localhost:3000
```

Other scripts: `npm run build` → `npm start`, and `npm run lint`.

Local development uses Webpack with a 1536 MiB Node old-space limit and reduced
compilation parallelism. The limit applies to JavaScript old space, not total
RAM across native allocations and worker processes. Plain `npm run dev` exits
without starting Next; automatic preview configurations are disabled because
this 8 GB Mac has experienced system freezes. Agents must follow `AGENTS.md`
and must not start servers or builds without explicit authorization.

Path alias: `@/*` resolves to `src/*` (see `tsconfig.json`).

---

## SEO & social metadata

`src/app/layout.tsx` sets the global metadata for `https://alexisrs.dev`:

- Canonical URL via `alternates.canonical`.
- Open Graph title, description, site name and a 1200×630 `og-image.png`.
- A single `<h1>` per page; panel wordmarks use `<h2>`.

Update `public/og-image.png` if you change the preview image.

### Environment variables

Create a `.env.local` with the keys for the features you want live. Everything renders without them, but the chat terminal and contact form need their backends:

| Variable | Used by | Notes |
| --- | --- | --- |
| `OPENAI_API_KEY` | `/api/chat` | Default chat provider. |
| `CHAT_PROVIDER` | `/api/chat` | `openai`, `kimi` or `compatible`. Without it, `CHAT_BASE_URL` selects `compatible` and a Moonshot key selects `kimi`. |
| `CHAT_BASE_URL` / `CHAT_MODEL` / `CHAT_API_KEY` | `/api/chat` | Any OpenAI-compatible chat-completions endpoint. `CHAT_MAX_TOKENS` defaults to 900. |
| `MOONSHOT_API_KEY` / `KIMI_API_KEY` | `/api/chat` | Optional Kimi (Moonshot) provider. `KIMI_BASE_URL` / `KIMI_MODEL` override the defaults. |
| `NEXT_WEB3FORMS_KEY` | `/api/contact` | Web3Forms access key for the contact form. |

---

## Architecture

Top-level composition is intentionally thin — the home route just mounts the panel sequence:

```tsx
// src/app/page.tsx
export default function Home() {
  return (
    <main className="relative h-[100svh] overflow-hidden">
      <HeroCarouselSequence />
    </main>
  );
}
```

`src/app/layout.tsx` wraps every route with the language and navigation providers, the loaded fonts (Geist, Geist Mono, Bebas Neue, Cormorant Garamond, Space Mono), PWA/iOS metadata, and `AppChrome` (the shared nav/status shell).

### Home panel sequence — `src/components/v3/hero-carousel-sequence.tsx`

A wheel/swipe-driven sequence that advances one panel at a time and tints the browser top bar per panel. On mobile, panels that overflow (like Plebes) absorb the swipe to scroll their own content before advancing.

| # | Panel | Component |
| --- | --- | --- |
| 0 | Inicio | `v2/hero-v2.tsx` — macOS desktop with the terminal intro and the AI assistant |
| 1 | Projects | `case-study/case-study-window.tsx` — one case study window for every project, filled from `CASE_STUDIES` in `src/lib/desktop/portfolio-content.ts` |
| 2 | Get in touch | `contact-gateway.tsx` — pixel-art contact panel |

### Other routes

- `/legacy` — the previous "PokeFolio" retro portfolio (`src/components/legacy/pokefolio/*`), with its own music context, projects, and about pages.
- `/projects/[id]` — per-project detail route.
- `/cv` — the CV as a plain page.
- `/nous` — the page sent with the Nous Research applications. English only, `noindex`, and not linked from the site.

`AppChrome` hides the shared nav/status shell on `/legacy` and the other pages listed in `HIDE_CHROME_PREFIXES` in `src/components/app-chrome.tsx`.

### API routes

- `src/app/api/chat/route.ts` — powers the hero chat terminal. Resolves a provider (OpenAI by default, Kimi/Moonshot or any OpenAI-compatible endpoint when configured) in `src/lib/ai/chat-provider.ts`.
- `src/app/api/contact/route.ts` — forwards the contact form to Web3Forms.

---

## Internationalization (EN/ES)

The supported languages are English and Spanish (`src/lib/language.ts`). `getRequestLanguage()` picks one for every server render, in this order:

1. The language the visitor chose with a switcher, saved in the `app_lang` cookie.
2. The visitor's country, from the `x-vercel-ip-country` header Vercel sets from their IP: Spanish in Spanish-speaking countries, English everywhere else. The site never reads or stores the IP.
3. Spanish, when there is no header, as in local development. To see the English default locally, send the header yourself: `curl -H "x-vercel-ip-country: US" http://localhost:3000`.

`useLanguage()` shares the selection across the desktop, blog, project pages and invitations; switching languages refreshes the server-rendered content and updates `<html lang>`. Existing bilingual copy stays near its component; shared UI translations live in `src/lib/locale-copy.json`, and the blog article has its own English translation file. Code samples, project names and URLs retain their original values.

The root layout reads the request, so pages render per visitor and are never cached in one language for everyone. No translation service or additional runtime dependency is required.

---

## Editing common things

- **Add/adjust a home panel:** edit the `PANELS` array and imports in `src/components/v3/hero-carousel-sequence.tsx`.
- **Add or edit a case study:** add the project to `CURATED_PROJECTS` and its entry to `CASE_STUDIES` in `src/lib/desktop/portfolio-content.ts`.
- **Page title and description:** `src/lib/site-copy.ts`.
- **Project order:** `CURATED_PROJECTS` for the lists, `DESKTOP_ORDER` in `src/lib/desktop/project-details.ts` for the desktop icons.
- **Project data:** `src/components/v3/data/` and `src/components/data/`.
- **Per-panel top-bar color:** `PANEL_THEME_COLORS` in `hero-carousel-sequence.tsx`.
- **Hero art:** animated WebP at `public/coffee-desktop.webp` plus its first frame, `public/coffee-desktop-still.webp`, which paints with the page until the animation has downloaded. The original GIF (`public/16.gif`) was removed to keep the repo small; recover it from git history with `git show 68d4f0d:public/16.gif > 16.gif`. Mobile uses its existing smaller assets in `public/mobile/`.
- **Desktop icons:** pre-sized WebPs in `public/desktop-icons/` (192px on the short side), served without the image optimizer so they load with the page.

---

## Notes

- `gba.alexisrs.dev` sirve únicamente la consola Game Boy en `/gba` (rewrite de
  la raíz por host + middleware que redirige el resto de rutas). Ver
  [docs/gba-domain.md](docs/gba-domain.md).

- La consola Game Boy acepta una IA con visión mediante un servidor MCP local
  (stdio + WebSocket en 127.0.0.1): `scripts/gameboy-mcp.mjs`. Configuración,
  emparejamiento, límites y validación manual en
  [docs/gameboy-ai-mcp.md](docs/gameboy-ai-mcp.md).

- Desktop artwork is served as static files (not through `next/image`) to preserve animation. The animation is lossy WebP at quality 80: 1,669,306 bytes, 90.2% smaller than the source GIF (17,020,818) and 72.1% smaller than the previous lossless WebP (5,992,350), with the same frames, transparency and timing. At 1:1 the only visible difference is slightly smoothed GIF dithering.
- Recreate the animation from that GIF with `gif2webp -lossy -q 80 -m 6 16.gif -o public/coffee-desktop.webp`. The still is frame 1 (836×1943 at offset 206,32) padded onto the 1268×2000 canvas and encoded with `cwebp -q 80 -m 6`, so it lines up exactly with the animation.
- The wallpaper is `public/macos-wallpaper-purple.webp`: `cwebp -q 90 -m 6 -sharp_yuv -f 0 -sns 0` from the JPG (88 KB vs 832 KB), with settings that keep its film grain. The JPG is in git history: `git show 68d4f0d:public/macos-wallpaper-purple.jpg`.
- Panels use `100svh` and gesture handling tuned for mobile; test scroll-vs-advance behavior on a real device when changing panel heights.
