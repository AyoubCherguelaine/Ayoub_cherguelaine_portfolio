'use client';

import * as React from 'react';
import Image from 'next/image';
import { HeroScene } from '@/components/motion/HeroScene';

/**
 * Immersive hero template. Replace the copy props, fallback image and CTA handlers.
 * Text is server-rendered and animated with pure-CSS `.hero-rise`; the 3D scene loads after hydration.
 */
interface HeroProps {
  dir: 'rtl' | 'ltr';
  kicker: string;
  title: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  note?: string;
  image: { src: string; alt: string; width: number; height: number };
  caption?: { kicker: string; text: string };
}

const rise = (ms: number) => ({ '--rise-delay': `${ms}ms` }) as React.CSSProperties;

export function Hero({ dir, kicker, title, subtitle, primaryCta, secondaryCta, note, image, caption }: HeroProps) {
  const [sceneReady, setSceneReady] = React.useState(false);

  return (
    <section id="home" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 pt-8 pb-12">
        <div className="relative isolate overflow-hidden rounded-3xl bg-[#03140b] text-white brand-shadow-lg">
          {/* Ambient light and grid */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="hero-glow absolute -top-1/3 start-[-10%] h-[38rem] w-[38rem] rounded-full bg-[var(--primary)] opacity-60 blur-[120px]" />
            <div
              className="hero-glow absolute -bottom-1/2 end-[-15%] h-[34rem] w-[34rem] rounded-full bg-[#10b981] opacity-25 blur-[130px]"
              style={{ animationDelay: '-7s' }}
            />
            <div
              className="absolute inset-0 opacity-[0.09]"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(167,243,208,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(167,243,208,0.6) 1px, transparent 1px)',
                backgroundSize: '44px 44px',
                maskImage: 'radial-gradient(ellipse at center, #000 30%, transparent 75%)',
              }}
            />
          </div>

          <div className="grid grid-cols-1 items-center gap-6 p-8 lg:grid-cols-12 lg:gap-4 lg:p-12">
            <div className="relative z-10 space-y-6 lg:col-span-6">
              <div
                className="hero-rise inline-flex items-center gap-2 rounded-full border border-[#a7f3d0]/25 bg-white/5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#a7f3d0] backdrop-blur-sm"
                style={rise(0)}
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-70 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34d399]" />
                </span>
                <span>{kicker}</span>
              </div>

              <h1
                className="hero-rise bg-gradient-to-b from-white via-white to-[#a7f3d0] bg-clip-text font-black leading-[1.06] tracking-tight text-transparent"
                style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.9rem)', textWrap: 'balance', ...rise(90) }}
              >
                {title}
              </h1>

              <p className="hero-rise max-w-xl text-base leading-relaxed text-white/80 md:text-lg" style={rise(180)}>
                {subtitle}
              </p>

              <div className="hero-rise flex flex-wrap items-center gap-4 pt-2" style={rise(270)}>
                <a
                  href={primaryCta.href}
                  className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[var(--primary)] shadow-[0_0_40px_-8px_rgba(52,211,153,0.7)] transition hover:bg-[#e6f2ec]"
                >
                  {primaryCta.label}
                </a>
                <a
                  href={secondaryCta.href}
                  className="rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  {secondaryCta.label}
                </a>
              </div>
              {note && (
                <p className="hero-rise text-xs font-semibold text-white/60" style={rise(340)}>
                  {note}
                </p>
              )}
            </div>

            {/* 3D scene; the image is the LCP + no-WebGL fallback */}
            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-80 lg:-me-6 lg:h-[30rem]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  priority
                  className={`absolute inset-0 h-full w-full rounded-2xl object-cover transition-opacity duration-1000 ${
                    sceneReady ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <HeroScene dir={dir} onReady={() => setSceneReady(true)} className="absolute inset-0 h-full w-full" />
                {caption && (
                  <div className="absolute bottom-3 start-3 hidden rounded-2xl border border-white/10 bg-[#03140b]/60 p-4 backdrop-blur-md sm:block sm:max-w-xs">
                    <p className="text-[11px] font-bold text-[#a7f3d0]">{caption.kicker}</p>
                    <p className="mt-0.5 text-xs font-medium text-white/85">{caption.text}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
