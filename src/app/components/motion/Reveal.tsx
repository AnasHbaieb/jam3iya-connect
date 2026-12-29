'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
  immediate?: boolean;
}

export default function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  blur = false,
  immediate = false,
}: RevealProps) {
  const hidden = { opacity: 0, y, ...(blur ? { filter: 'blur(8px)' } : {}) };
  const visible = { opacity: 1, y: 0, ...(blur ? { filter: 'blur(0px)' } : {}) };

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
