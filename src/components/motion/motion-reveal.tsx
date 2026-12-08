"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const media = window.matchMedia(REDUCED_MOTION_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerReducedMotion() {
  return false;
}

export function MotionReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotion,
    getServerReducedMotion
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // If reduced motion is preferred, immediately set final state
    if (reduced) {
      element.style.opacity = "1";
      element.style.transform = "translateY(0)";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          element.style.opacity = "1";
          element.style.transform = "translateY(0)";
          observer.disconnect();
        }
      },
      { threshold: 0 }
    );

    observer.observe(element);
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={className || "motion-reveal"}
      style={{
        opacity: reduced ? "1" : "0",
        transform: reduced ? "translateY(0)" : "translateY(16px)",
        transition: reduced
          ? "none"
          : `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
