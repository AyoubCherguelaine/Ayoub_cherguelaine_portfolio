import * as React from 'react';
import { cn } from '@/lib/utils';

interface MarqueeProps {
  items: string[];
  className?: string;
  /** Seconds for one full loop. */
  duration?: number;
}

/** Infinite horizontal loop. Pauses on hover and stops for reduced-motion users. */
export function Marquee({ items, className, duration = 40 }: MarqueeProps) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-3 pe-3">
      {items.map((item) => (
        <li
          key={item}
          dir="auto"
          className="whitespace-nowrap border border-border bg-card px-4 py-2 font-mono text-[11px] tracking-wider text-foreground uppercase"
        >
          <span className="me-2 inline-block h-1.5 w-1.5 rounded-full bg-primary align-middle" />
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div className={cn('marquee group relative overflow-hidden', className)} dir="ltr">
      <div className="marquee-track flex w-max" style={{ animationDuration: `${duration}s` }}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
