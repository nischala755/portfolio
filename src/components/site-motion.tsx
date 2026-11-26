"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function SiteMotion() {
  const progressRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const stage = document.querySelector<HTMLElement>(".stage");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const updateProgress = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
        frame = 0;
      });
    };

    const updateSpotlight = (event: PointerEvent) => {
      if (!stage || !finePointer.matches || reducedMotion.matches) return;
      const bounds = stage.getBoundingClientRect();
      stage.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
      stage.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
      stage.style.setProperty("--spot-opacity", "1");
    };

    const resetSpotlight = () => stage?.style.setProperty("--spot-opacity", "0");
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    stage?.addEventListener("pointermove", updateSpotlight);
    stage?.addEventListener("pointerleave", resetSpotlight);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      stage?.removeEventListener("pointermove", updateSpotlight);
      stage?.removeEventListener("pointerleave", resetSpotlight);
      window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px]"><div ref={progressRef} className="h-full origin-left scale-x-0 bg-[#a9d842]" /></div>;
}
