"use client";
import Header from "./Header";
import Footer from "./Footer";
import { usePathname } from "next/navigation";
import MotionProvider from "./motion/MotionProvider";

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
        {children}
      </main>
      <Footer />
    </div>
  );

  return isAdminPage ? content : <MotionProvider>{content}</MotionProvider>;
}
