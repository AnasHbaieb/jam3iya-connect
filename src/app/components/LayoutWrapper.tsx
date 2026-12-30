"use client";
import Header from "./Header";
import Footer from "./Footer";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import MotionProvider from "./motion/MotionProvider";
import CursorGlow from "./motion/CursorGlow";
import BackToTop from "./motion/BackToTop";
import SmoothScroll from "./motion/SmoothScroll";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith("/admin");
  const content = (
    <div className="flex flex-col min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand-700 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        تخطَّ إلى المحتوى
      </a>
      <Header />
      <main id="main-content" className={`flex-grow ${!isAdminPage ? "bg-cream text-ink" : ""}`}>
        {isAdminPage ? (
          children
        ) : (
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        )}
      </main>
      <Footer />
      {!isAdminPage && (
        <>
          <SmoothScroll pathname={pathname} />
          <CursorGlow />
          <BackToTop />
          {/* Curtain sweep on every navigation */}
          <motion.div
            key={`curtain-${pathname}`}
            aria-hidden
            initial={{ scaleY: 0 }}
            animate={{ scaleY: [0, 1, 1, 0] }}
            transition={{ duration: 0.7, times: [0, 0.42, 0.58, 1], ease: [0.76, 0, 0.24, 1] }}
            style={{ transformOrigin: 'bottom' }}
            className="pointer-events-none fixed inset-0 z-[70] bg-gradient-to-b from-brand-800 via-brand-900 to-brand-900"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-gold-300 via-gold-400 to-transparent" />
          </motion.div>
        </>
      )}
    </div>
  );

  return isAdminPage ? content : <MotionProvider>{content}</MotionProvider>;
}
