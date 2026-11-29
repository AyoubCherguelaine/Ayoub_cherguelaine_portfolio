'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

type TiltCardProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Maximum tilt in degrees. */
  max?: number;
};

/**
 * Card that tilts toward the pointer in 3D with a soft light glare.
 * Writes styles directly (no re-render) and only reacts to mouse/pen, not touch.
 */
export function TiltCard({ max = 7, className, children, style, ...rest }: TiltCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const frame = React.useRef(0);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty('--tilt-x', `${(0.5 - py) * max * 2}deg`);
      el.style.setProperty('--tilt-y', `${(px - 0.5) * max * 2}deg`);
      el.style.setProperty('--glare-x', `${px * 100}%`);
      el.style.setProperty('--glare-y', `${py * 100}%`);
      el.dataset.tilting = 'true';
    });
  };

  const onPointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    delete el.dataset.tilting;
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={cn('tilt-card', className)}
      style={style}
      {...rest}
    >
      {children}
    </div>
  );
}
