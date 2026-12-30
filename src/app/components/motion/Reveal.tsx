'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type RevealDirection = 'up' | 'left' | 'right' | 'scale';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
  immediate?: boolean;
  direction?: RevealDirection;
}

const OFFSETS: Record<RevealDirection, { x?: number; y?: number; scale?: number }> = {
  up: {},
  left: { x: 36 },
  right: { x: -36 },
  scale: { scale: 0.92 },
};

export default function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  blur = false,
  immediate = false,
  direction = 'up',
}: RevealProps) {
  const offset = OFFSETS[direction];
  const hidden = {
    opacity: 0,
    y: direction === 'up' ? y : offset.y ?? 0,
    x: offset.x ?? 0,
    scale: offset.scale ?? 1,
    ...(blur ? { filter: 'blur(8px)' } : {}),
  };
  const visible = { opacity: 1, y: 0, x: 0, scale: 1, ...(blur ? { filter: 'blur(0px)' } : {}) };

  return (
    <motion.div
      className={className}
      initial={hidden}
      {...(immediate
        ? { animate: visible }
        : { whileInView: visible, viewport: { once: true, amount: 0.12 } })}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
