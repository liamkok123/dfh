"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";
import Logo from "@/components/ui/logo";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-slate-200 bg-canvas/90 backdrop-blur transition-all duration-300 dark:border-slate-800",
        scrolled ? "shadow-card backdrop-blur-md" : "shadow-none"
      )}
    >
      <div
        className={cn(
          "container-px mx-auto flex max-w-6xl items-center justify-between transition-all duration-300",
          scrolled ? "h-14" : "h-16"
        )}
      >
        <Link href="/" className="flex items-center">
          <Logo variant="full" height={32} priority />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  active ? "text-brand-500" : "text-fg/70 hover:text-fg"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-full bg-brand-500 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-600 sm:inline-flex"
          >
            צור קשר
          </Link>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="פתיחת תפריט"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-fg md:hidden dark:border-slate-800"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-canvas md:hidden dark:border-slate-800">
          <nav className="container-px mx-auto flex max-w-6xl flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-base font-medium transition-colors",
                    active ? "bg-brand-50 text-brand-500 dark:bg-brand-900/30" : "text-fg/80 hover:bg-slate-100 dark:hover:bg-slate-800"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="mt-2 rounded-full bg-brand-500 px-5 py-2.5 text-center text-sm font-medium text-white"
            >
              צור קשר
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
