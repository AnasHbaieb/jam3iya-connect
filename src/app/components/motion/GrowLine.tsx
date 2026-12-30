'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

/** Gradient underline that grows in when it scrolls into view. */
export default function GrowLine({ center = true }: { center?: boolean }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className={cn(
        'h-1 w-20 origin-center rounded-full bg-gradient-to-r from-brand-600 via-gold-300 to-gold-400',
        center && 'mx-auto'
      )}
    />
  );
}
