"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { CallButton } from "@/components/ui/call-button";
import { cn } from "@/lib/utils";
import type { MenuLink } from "@/content/types";

const defaultMenu: MenuLink[] = [
  { href: "/", label: "خانه" },
  { href: "/services/", label: "خدمات" },
  { href: "/cities/", label: "شهرهای تحت پوشش" },
  { href: "/blog/", label: "وبلاگ" },
  { href: "/reviews/", label: "نظرات مشتریان" },
  { href: "/contact/", label: "تماس با ما" },
];

export function Navbar({ menuItems }: { menuItems?: MenuLink[] }) {
  const menu = menuItems?.length ? menuItems : defaultMenu;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-shadow",
        scrolled ? "bg-background/90 shadow-soft backdrop-blur" : "bg-background"
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2" aria-label="خانه لوله یار">
          <Image
            src="/logo.png"
            alt={`لوگوی ${site.name}`}
            width={36}
            height={36}
            priority
            className="size-9"
          />
          <span className="hidden text-sm font-extrabold leading-tight sm:block">
            {site.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="ناوبری اصلی">
          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary hover:text-foreground",
                isActive(item.href)
                  ? "bg-secondary font-bold text-foreground"
                  : "text-foreground/80"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <CallButton size="sm" className="hidden shrink-0 sm:inline-flex" />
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

        <nav
          className={cn(
            "grid overflow-hidden border-t bg-background lg:hidden transition-[grid-template-rows] duration-250 ease-in-out",
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          )}
          aria-label="ناوبری موبایل"
        >
          <div className="min-h-0 container-page flex flex-col gap-1 py-4">
            {menu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-xl px-4 py-3 text-sm font-medium hover:bg-secondary",
                  isActive(item.href) && "bg-secondary font-bold"
                )}
              >
                {item.label}
              </Link>
            ))}
            <CallButton size="lg" className="mt-2 w-full" />
          </div>
        </nav>
    </header>
  );
}