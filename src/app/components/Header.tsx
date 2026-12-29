"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, LogIn, Menu, UserRound, X } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { href: "/produits", label: "المشاريع" },
  { href: "/tataw3", label: "تطوع معنا" },
  { href: "/new", label: "مستجدات" },
];

const ABOUT_LINKS = [
  { href: "/nous/about", label: "تعريف الجمعية" },
  { href: "/Contact", label: "اتصل بنا" },
  { href: "/nous/haykal", label: "الهيكل الاداري" },
  { href: "/nous/raports", label: "التقارير السنوية" },
];

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isAdminPage = pathname.startsWith("/admin");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  useEffect(() => {
    let active = true;
    fetch("/api/me")
      .then((response) => {
        if (active) setIsLoggedIn(response.ok);
      })
      .catch(() => {
        if (active) setIsLoggedIn(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // إغلاق القوائم عند تغيير الصفحة
  useEffect(() => {
    setMenuOpen(false);
    setAboutOpen(false);
  }, [pathname]);

  // منع تمرير الخلفية عند فتح قائمة الهاتف
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleUserIconClick = async () => {
    if (isLoggedIn) {
      if (!window.confirm("هل أنت متأكد من الغاء تسجيل الدخول؟")) return;
      await fetch("/api/logout", { method: "POST" });
      setIsLoggedIn(false);
      router.push("/");
    } else {
      router.push("/login");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-cream/85 backdrop-blur-md">
      {!isAdminPage && (
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="absolute inset-x-0 top-0 h-[3px] origin-right bg-gradient-to-l from-brand-600 via-gold-300 to-gold-500"
        />
      )}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Image
            src="/kalima.jpg"
            alt="شعار الجمعية"
            width={52}
            height={52}
            className="h-11 w-11 rounded-full ring-1 ring-brand-100 sm:h-[52px] sm:w-[52px]"
          />
          <span className="arabic-title truncate text-base font-bold leading-tight text-brand-800 sm:text-xl lg:text-2xl">
            الجمعية الخيرية الكلمة الطيبة
          </span>
        </Link>

        {/* التنقل على الشاشات الكبيرة */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="التنقل الرئيسي">
          <div className="group relative">
            <button type="button" className="nav-link inline-flex items-center gap-1">
              من نحن
              <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
            </button>
            <div className="invisible absolute right-0 mt-2 w-52 translate-y-1 rounded-2xl border border-line bg-white p-2 opacity-0 shadow-lift transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              {ABOUT_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex min-h-11 items-center rounded-xl px-3 text-sm font-semibold text-ink/80 transition hover:bg-brand-50 hover:text-brand-700"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn("nav-link", pathname.startsWith(link.href) && "bg-brand-50 text-brand-700")}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <button
            onClick={handleUserIconClick}
            aria-label={isLoggedIn ? "تسجيل الخروج" : "تسجيل الدخول"}
            className="flex h-11 w-11 items-center justify-center rounded-full text-brand-700 ring-1 ring-brand-200 transition hover:bg-brand-50 hover:ring-brand-400"
          >
            {isLoggedIn ? <UserRound className="h-5 w-5" /> : <LogIn className="h-5 w-5" />}
          </button>
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-full text-brand-800 ring-1 ring-brand-200 md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* قائمة الهاتف */}
      <div
        className={cn(
          "overflow-hidden border-t border-line/70 bg-cream transition-[max-height,opacity] duration-300 md:hidden",
          menuOpen ? "max-h-[80vh] overflow-y-auto opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="space-y-1 px-4 py-4" aria-label="قائمة الهاتف">
          <button
            type="button"
            onClick={() => setAboutOpen((open) => !open)}
            className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-lg font-bold text-brand-800 hover:bg-brand-50"
            aria-expanded={aboutOpen}
          >
            من نحن
            <ChevronDown className={cn("h-5 w-5 transition-transform", aboutOpen && "rotate-180")} />
          </button>
          {aboutOpen && (
            <div className="space-y-1 border-r-2 border-brand-100 pr-3">
              {ABOUT_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded-lg px-3 py-2 text-base font-semibold text-ink/80 hover:bg-brand-50 hover:text-brand-700"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-xl px-3 py-3 text-lg font-bold text-brand-800 hover:bg-brand-50"
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={handleUserIconClick}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-brand-700 px-4 py-3 font-bold text-white"
          >
            {isLoggedIn ? (
              <>
                <UserRound className="h-5 w-5" /> تسجيل الخروج
              </>
            ) : (
              <>
                <LogIn className="h-5 w-5" /> تسجيل الدخول
              </>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
