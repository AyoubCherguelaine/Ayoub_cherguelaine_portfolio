'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

interface HeroSceneProps {
  dir: 'rtl' | 'ltr';
  className?: string;
  /** Called once the 3D scene has drawn its first frame. */
  onReady?: () => void;
}

/**
 * Client-only 3D canvas. three.js is loaded in a separate chunk after hydration, so it never
 * blocks the first paint or the prerendered HTML. Without WebGL the caller's fallback stays.
 */
export function HeroScene({ dir, className, onReady }: HeroSceneProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = React.useState(false);
  const onReadyRef = React.useRef(onReady);
  onReadyRef.current = onReady;

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !webglAvailable()) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    import('@/lib/three/document-scene')
      .then(({ createDocumentScene }) => {
        if (cancelled) return;
        dispose = createDocumentScene(canvas, {
          dir,
          onReady: () => {
            setReady(true);
            onReadyRef.current?.();
          },
        });
      })
      .catch(() => {
        /* keep the static fallback */
      });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [dir]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn('transition-opacity duration-1000', ready ? 'opacity-100' : 'opacity-0', className)}
    />
  );
}
