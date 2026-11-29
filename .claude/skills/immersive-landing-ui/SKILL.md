---
name: immersive-landing-ui
description: Build or restyle a landing page / marketing site in the user's signature "immersive" style — dark brand hero with ambient glow + grid, a lazy-loaded three.js 3D hero scene that visualises the product, CSS hero entrance, scroll reveals, 3D tilt cards, infinite marquee and scroll progress bar — on Next.js (App Router) + React + TypeScript + Tailwind v4 + motion, multilingual/RTL-ready and SEO-safe. Use whenever the user asks for a landing page, hero, "3D", "motion", "animations", "make it look like arabic.ai / premium / modern", or to apply "my UI style" to a project.
---

# Immersive landing UI

The user's house style for landing pages. Proven on the SDA landing (Arabic/French/English OCR site).
Goal: a page that feels premium and alive **without** hurting SEO, first paint, accessibility or RTL.

## Stack (default)

- **Next.js App Router**, React 19, TypeScript, **Tailwind v4** (logical properties: `ps/pe/ms/me/start/end`, `rtl:` variant).
- **motion** (`motion/react`) for springs/scroll values; **three** for the 3D hero (vanilla three, no R3F — smaller, full control).
- **lucide-react** icons, `clsx` + `tailwind-merge` → `cn()` in `lib/utils.ts`.
- Fonts self-hosted (`next/font/local` or `@fontsource/*`) — never load from Google CDNs.
- Install: `npm i three motion lucide-react clsx tailwind-merge && npm i -D @types/three`.

If the project is not Next.js (e.g. Vite + React), the same files work: drop `'use client'`, and replace `usePathname` in `ScrollReveal` with a mount-only effect.

## Workflow

1. **Read the brand**: primary colour, logo, languages (RTL?), what the product *does*. Derive tokens (see `references/design-system.md`).
2. **Copy the kit** from `assets/next/` into the project:
   - `styles/motion.css` → import once in `app/globals.css` (`@import "./motion.css";` or paste).
   - `components/motion/*` → `components/motion/`.
   - `lib/three/document-scene.ts` → `lib/three/` and **re-theme / re-concept it** for the product (see `references/three-hero.md`). Never ship the OCR scene unchanged on a non-OCR product.
   - `components/sections/Hero.tsx` → starting point for the hero.
3. Mount `<ScrollProgress />` and `<ScrollReveal />` once in `app/[locale]/layout.tsx` (or `app/layout.tsx`).
4. Build sections with the patterns in `references/design-system.md`; wrap feature/problem cards in `<TiltCard>`; add a `<Marquee>` band of use-cases/clients under the hero.
5. **Verify** (see Checklist) — build, view at desktop + 390px phone in both LTR and RTL.

## Non-negotiable rules

- **SEO/first paint first.** All text is server-rendered. three.js is loaded only via dynamic `import()` inside `useEffect` (separate chunk). The hero `<h1>` is never hidden waiting for JS.
- **Hero entrance is pure CSS** (`.hero-rise` + `--rise-delay`), not motion `initial={{opacity:0}}` — that ships invisible HTML.
- **Scroll reveal is applied after hydration and only to elements below the fold** → no-JS users see everything, nothing on screen flickers. Reveal uses the individual `translate` property so it composes with tilt `transform`.
- **3D scene**: static image fallback (also the LCP image) that crossfades out on `onReady`; check WebGL support; pause on `IntersectionObserver` off-screen and `visibilitychange`; cap DPR at 2; dispose everything on unmount; one still frame for `prefers-reduced-motion`.
- **Reduced motion**: every animation has a `prefers-reduced-motion: reduce` off switch (already in `motion.css`).
- **Touch**: tilt ignores `pointerType === 'touch'`; marquee pauses on hover.
- **RTL**: use logical classes; 3D scene takes `dir` and mirrors its layout (`side = dir === 'rtl' ? -1 : 1`); marquee track is forced `dir="ltr"` with `dir="auto"` items; progress bar `transformOrigin` flips.
- **Mobile**: nav links `hidden md:flex` (keep language switch + CTA); `body { overflow-x: clip }`; 3D camera zooms to fit narrow aspect; hide decorative chips on `< sm`.
- **Content honesty**: the 3D scene shows abstract shapes (bars, boxes, cards), not fake customer data, invoices, numbers or logos.
- Keep bundles honest: report the three chunk size (~120 KB gzip) to the user.

## Checklist before saying "done"

- `tsc --noEmit`, tests, `next build` pass.
- Screenshot desktop (1440) and phone (390). Headless Chrome enforces a ~500px minimum window — for a true 390px view load the page inside a 390px `<iframe>`. WebGL in headless: `--use-angle=swiftshader --enable-unsafe-swiftshader`.
- Check LTR **and** RTL locales, no horizontal scroll, no console/hydration errors.
- Tell the user what you could not verify (e.g. live animation feel, hover).

## References

- `references/design-system.md` — tokens, hero/section/card patterns, typography.
- `references/motion.md` — every motion primitive, how and where to use it.
- `references/three-hero.md` — scene architecture, how to re-concept it for any product, performance rules.
- `assets/next/` — copy-ready Next.js files.
