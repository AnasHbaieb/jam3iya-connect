'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="العودة إلى الأعلى"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.6, rotate: -30 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.6 }}
          whileHover={reduced ? undefined : { scale: 1.12, rotate: -4 }}
          whileTap={reduced ? undefined : { scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 320, damping: 20 }}
          onClick={() => {
            const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
            if (lenis && !reduced) {
              lenis.scrollTo(0, { duration: 1.2 });
            } else {
              window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
            }
          }}
          className="sheen-button fixed bottom-5 left-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-brand-700 text-white shadow-lift ring-1 ring-gold-300/50 hover:bg-brand-800"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
