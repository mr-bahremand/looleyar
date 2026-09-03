import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingActions } from "@/components/widgets/floating-actions";
import { SiteJsonLd } from "@/components/seo/site-jsonld";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        پرش به محتوای اصلی
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteJsonLd />
      <Footer />
      <FloatingActions />
    </>
  );
}