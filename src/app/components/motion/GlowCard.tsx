'use client';

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import type { PointerEvent, ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  tilt?: number;
}

export default function GlowCard({ children, className, tilt = 4 }: GlowCardProps) {
  const reduced = useReducedMotion();
  const x = useMotionValue(50);
  const y = useMotionValue(50);
  const smoothX = useSpring(x, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(y, { stiffness: 220, damping: 24 });
  const rotateX = useSpring(useTransform(smoothY, [0, 100], [tilt, -tilt]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(smoothX, [0, 100], [-tilt, tilt]), {
    stiffness: 180,
    damping: 20,
  });
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${smoothX}% ${smoothY}%, rgb(233 196 106 / 0.22), transparent 65%)`;

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width) * 100);
    y.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  const handlePointerLeave = () => {
    x.set(50);
    y.set(50);
  };

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={reduced ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={reduced ? undefined : { y: -5, scale: 1.015 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className={cn(
          'group relative h-full overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-shadow duration-300 hover:border-gold-200 hover:shadow-lift',
          className
        )}
      >
        {!reduced && (
          <motion.div
            aria-hidden
            style={{ background: spotlight }}
            className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
        <div className="relative z-20 h-full">{children}</div>
      </motion.div>
    </div>
  );
}
