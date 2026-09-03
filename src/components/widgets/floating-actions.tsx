"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";

export function FloatingActions() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 z-40 flex items-center gap-3 end-5">
      <AnimatePresence>
        {show && (
          <motion.a
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="گفتگو در واتس‌اپ"
            className="grid size-12 place-items-center rounded-full bg-emerald-500 text-white shadow-lift transition hover:scale-105"
          >
            <MessageCircle className="size-6" aria-hidden />
          </motion.a>
        )}
      </AnimatePresence>

      <a
        href={`tel:${site.phoneTel}`}
        aria-label={`تماس با ${site.name}`}
        className="grid size-14 place-items-center rounded-full bg-cta text-white shadow-lift transition hover:scale-105 animate-pulse-ring"
      >
        <Phone className="size-7" aria-hidden />
      </a>
    </div>
  );
}