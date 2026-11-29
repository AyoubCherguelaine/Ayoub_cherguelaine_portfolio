'use client';

import { motion, useScroll, useSpring } from 'motion/react';

/** Thin progress line at the very top of the page. */
export function ScrollProgress({ dir = 'ltr' }: { dir?: 'rtl' | 'ltr' }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: dir === 'rtl' ? '100% 50%' : '0% 50%' }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-[#8fa277] via-[#c1f760] to-[#eaffc4]"
    />
  );
}
