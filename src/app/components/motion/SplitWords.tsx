'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
};

const word = {
  hidden: { opacity: 0, y: 34, rotateX: -70, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/**
 * Reveals a heading word-by-word (flip + rise). Word-level, not
 * letter-level: Arabic letters join, so splitting letters would
 * break the script's shapes.
 */
export default function SplitWords({
  text,
  className,
  wordClassName,
  delay = 0,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  const words = text.split(/\s+/).filter(Boolean);

  if (reduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      className={cn('inline-block [perspective:700px]', className)}
      variants={container}
      initial="hidden"
      animate="show"
      transition={{ delay }}
      aria-label={text}
      role="text"
    >
      {words.map((w, index) => (
        <motion.span
          key={`${w}-${index}`}
          variants={word}
          aria-hidden
          className={cn('inline-block will-change-transform', wordClassName)}
        >
          {w}
          {index < words.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </motion.span>
  );
}
