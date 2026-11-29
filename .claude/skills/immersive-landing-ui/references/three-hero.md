# 3D hero scene

Template: `assets/next/lib/three/document-scene.ts` (vanilla three, ~12 KB source, three chunk ~120 KB gzip).
Wrapper: `assets/next/components/motion/HeroScene.tsx`.

## Concept rule: visualise the product's transformation

The scene must tell the product story in one loop: **input → process → structured output**.
SDA (OCR): page stack → scan beam draws boxes on lines → particles fly into "data field" cards.

Re-concept examples:
- Analytics / BI: scattered points → sweep → bars/graph cards.
- Speech AI: waveform ribbon → beam → transcript cards.
- Security: packet stream → shield plane → "allowed / blocked" cards.
- Logistics: parcels on a curve → hub → route cards.
- E-commerce: product planes → cart → order cards.

Keep it abstract (bars, boxes, dots, cards). No fake customer data, logos or numbers.

## Architecture (keep this shape)

```ts
export function createScene(canvas, { dir, onReady }): () => void   // returns dispose
```
1. Renderer: `alpha: true, antialias: true, powerPreference: 'low-power'`, DPR `min(dpr, 2)`, `outputColorSpace = SRGB`.
2. `PerspectiveCamera(35)`; `resize()` via `ResizeObserver`; on narrow aspect push camera back so ~5.2 world units fit.
3. Root `Group` angled (`rotation.y = -0.32 * side`) — gives depth; pointer parallax lerps rotation (`dt * 3`).
4. Textures from `<canvas>` drawn at runtime (`CanvasTexture`, `SRGBColorSpace`) — no image downloads; deterministic PRNG for layouts.
5. Reveal effects with a small `ShaderMaterial` (mix two textures by a uniform), ending with `#include <colorspace_fragment>`.
6. Glow = additive-blended planes with gradient textures; particles = `Points` + radial dot texture + vertex colours (fade = darker colour under additive blending). Update positions on CPU (≤ 400 points).
7. Loop with `requestAnimationFrame`, `dt` clamped to 0.05; play/pause via `IntersectionObserver` + `visibilitychange`.
8. Reduced motion: render one frame mid-animation, no loop, no pointer listener.
9. `dispose()`: cancel RAF, disconnect observers, remove listeners, dispose every geometry/material/texture (track them in an array), `renderer.dispose()`.
10. RTL: `side = dir === 'rtl' ? -1 : 1`, multiply x positions and y rotations by `side` so output lands on the reading-end side.

## Integration (Next.js)

- `HeroScene` is `'use client'`, checks WebGL, then `import('@/lib/three/document-scene')` in `useEffect` — never imported at module top level, never rendered on the server.
- Hero renders a `next/image` (priority) fallback absolutely positioned; it fades to `opacity-0` when `onReady` fires. Keep it — it is the LCP element and the no-WebGL view.
- Canvas: `absolute inset-0 h-full w-full`, `aria-hidden`, fades in over 1s.

## Theming

Swap the constants at the top (`EMERALD`, `MINT`, paper/card fills, `0xd1fae5` beam) for the brand's accent/light-accent, keeping additive glow colours light and saturated.
