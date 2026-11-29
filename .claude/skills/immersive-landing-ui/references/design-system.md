# Design system

## Tokens (derive from the brand; SDA values shown)

| Role | SDA value | Rule for a new brand |
|---|---|---|
| Primary | `#006233` | Brand colour, used for CTAs, kickers, numbers |
| Hero base | `#03140b` | Primary darkened to ~5% lightness (near-black tinted with brand hue) |
| Glow 1 | `#006233` @ 60% | Primary |
| Glow 2 / accent | `#10b981` @ 25% | Brighter sibling of primary |
| Light accent | `#a7f3d0` | Very light tint — kickers on dark, gradient end of h1 |
| Surface soft | `#f3f6f4` | Primary at ~3% on white — section bands, stat tiles |
| Surface tint | `#e6f2ec` | Primary at ~10% — solution chips, active nav |
| Text | `#111814` / muted `#48564e` | Near-black tinted with brand hue |

Put them in `:root` CSS vars (`--primary`, `--muted` …) and also use arbitrary Tailwind values where needed.

Shadows:
```css
.brand-shadow    { box-shadow: 0 10px 32px -4px rgb(0 45 22 / .07), 0 2px 8px -1px rgb(0 45 22 / .04); }
.brand-shadow-lg { box-shadow: 0 24px 48px -12px rgb(0 38 19 / .16), 0 4px 16px -2px rgb(0 38 19 / .08); }
```
(Tint the rgb with the brand hue.)

## Typography

- Latin: Source Sans 3 (400–900); Arabic: IBM Plex Sans Arabic (400–700); numbers/codes: Source Code Pro with `tabular-nums`.
- Headings: `font-black tracking-tight`, letter-spacing `-0.025em`, `textWrap: 'balance'`.
- H1: `clamp(2.25rem, 4.4vw, 3.9rem)`, `leading-[1.06]`, gradient text `bg-gradient-to-b from-white via-white to-[light-accent] bg-clip-text text-transparent`.
- Kicker: `text-xs font-bold tracking-wider uppercase` in light accent (dark bg) or primary (light bg).

## Page rhythm

1. Sticky white nav, `bg-white/95 backdrop-blur`, active link = tinted pill. Nav links `hidden md:flex`.
2. **Hero panel**: `max-w-7xl` container, `rounded-3xl`, dark base, `relative isolate overflow-hidden`:
   - two blurred glow blobs (`.hero-glow`, `blur-[120px]`, one with `animationDelay: -7s`),
   - a masked grid (`44px` lines at 9% opacity, radial mask),
   - 12-col grid: text `lg:col-span-6`, 3D scene `lg:col-span-6` at `h-72 sm:h-80 lg:h-[30rem]`,
   - kicker pill with live ping dot, gradient h1, subtitle `text-white/80`, white CTA with glow `shadow-[0_0_40px_-8px_rgba(accent,.7)]` + outline CTA, small price/trust note.
3. **Stat tiles** (4, `grid-cols-2 lg:grid-cols-4`) in soft surface, mono numbers. Every stat must be unambiguous (label market estimates as estimates).
4. **Marquee band** of use-cases / document types / client sectors with a small uppercase label.
5. **Problem → solution cards** (TiltCard) on a soft band: code, problem, consequence, tinted solution chip.
6. **Bento features**: `lg:grid-cols-3`, mixing primary, deep-forest, tint and soft surfaces; wide cards `lg:col-span-2` (tilt max 3°), narrow ones tilt 6°.
7. **Offers** full width, stacked (`flex flex-col gap-6`), each a 12-col card: coloured header band `lg:col-span-5`, body `lg:col-span-7`; comparison table; step ladder with "Start here".
8. **Contact**: dark info panel + form; real human channels (tel, WhatsApp, address); price anchor near the CTA.
9. Footer with crawlable language links.

## Copy rules

- Title says *what you sell* in search words (e.g. "Arabic OCR & Document AI for MENA").
- No duplicated ideas across sections; each section has one job.
- No tech-stack jargon for business buyers.
