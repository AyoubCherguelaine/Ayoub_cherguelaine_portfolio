# Motion primitives

All CSS lives in `assets/next/styles/motion.css`; components in `assets/next/components/motion/`.

| Primitive | File | Use for | Notes |
|---|---|---|---|
| Hero entrance | `.hero-rise` + `style={{'--rise-delay':'90ms'}}` | Hero kicker, h1, subtitle, CTAs, note (0/90/180/270/340ms) | Pure CSS: runs before JS, so prerendered HTML is never invisible |
| Ambient glow | `.hero-glow` | 2 blurred blobs in the hero | 14s drift; second blob `animationDelay: '-7s'` |
| Scroll reveal | `<ScrollReveal selectors={[...]} />` in layout | Section h2, cards, articles, list items | Added after hydration, only below the fold; siblings staggered 90ms (max 5); opacity + `translate` + blur |
| Tilt card | `<TiltCard max={6}>` | Problem cards, bento features, pricing cards | Writes CSS vars directly (no re-render); glare via `::after`; ignores touch |
| Marquee | `<Marquee items={[...]} duration={40} />` | Use-cases, sectors, client names | Duplicated row `aria-hidden`; edge mask; pauses on hover; forced LTR track |
| Scroll progress | `<ScrollProgress dir={dir} />` | Top of every page | motion `useScroll` + `useSpring`; origin flips in RTL |
| 3D hero | `<HeroScene dir onReady />` | Hero visual | See three-hero.md |
| In-component transitions | `motion/react` `AnimatePresence` | Tabs, advisors, recommendations swapping | Keep durations 0.2–0.35s |

## Easing and timing

- Standard ease: `cubic-bezier(0.2, 0.7, 0.2, 1)`; reveal 0.8s; hero rise 0.9s.
- Springs (motion): `{ stiffness: 140, damping: 30, mass: 0.3 }` for progress-like values.
- Hover transitions 0.12s while tracking, 0.5s settle back.

## Why these choices

- `translate` (individual property) for reveal vs `transform` for tilt → both apply to the same element without fighting.
- No `motion` `initial={{ opacity: 0 }}` on server-rendered content: it would ship hidden HTML and hurt LCP/SEO.
- Selector-based reveal means sections need no extra markup; pass project-specific selectors.

## Reduced motion

`motion.css` turns off hero-rise, glow, marquee, reveal hidden state and tilt under `prefers-reduced-motion: reduce`. `ScrollReveal` and the 3D scene also check it in JS.
