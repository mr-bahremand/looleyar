"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const menu = [
  { href: "/", label: "خانه" },
  { href: "/services/", label: "خدمات" },
  { href: "/cities/", label: "شهرهای تحت پوشش" },
  { href: "/blog/", label: "وبلاگ" },
  { href: "/reviews/", label: "نظرات مشتریان" },
  { href: "/contact/", label: "تماس با ما" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-shadow",
        scrolled ? "bg-background/90 shadow-soft backdrop-blur" : "bg-background"
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2" aria-label="خانه لوله بازکنی گیلان">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-sm font-black text-primary-foreground">
            ل
          </span>
          <span className="hidden text-sm font-extrabold leading-tight sm:block">
            {site.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="ناوبری اصلی">
          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phoneTel}`}
            className="hidden items-center gap-2 rounded-full bg-cta px-4 py-2 text-sm font-bold text-cta-foreground shadow-soft transition hover:bg-cta/90 sm:inline-flex"
          >
            <Phone className="size-4" aria-hidden />
            <span dir="ltr">{site.phoneDisplay}</span>
          </a>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "بستن منو" : "باز کردن منو"}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t bg-background lg:hidden"
            aria-label="ناوبری موبایل"
          >
            <div className="container-page flex flex-col gap-1 py-4">
              {menu.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-secondary"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={`tel:${site.phoneTel}`}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-cta px-4 py-3 text-sm font-bold text-cta-foreground"
              >
                <Phone className="size-4" aria-hidden />
                <span dir="ltr">{site.phoneDisplay}</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}