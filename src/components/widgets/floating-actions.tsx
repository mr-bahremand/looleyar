"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { CallButton } from "@/components/ui/call-button";

export function FloatingActions() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] end-[max(1.25rem,env(safe-area-inset-left))] z-40">
      <div
        className={cn(
          "transition-all duration-300",
          show ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-5 pointer-events-none"
        )}
      >
        <CallButton
          size="xl"
          className="animate-pulse-ring hover:scale-105 hover:animate-none"
        />
      </div>
    </div>
  );
}