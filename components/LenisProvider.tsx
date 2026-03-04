"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      // Tweak to taste
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      smoothTouch: false,
    });

    // Let ScrollTrigger know when Lenis scrolls
    lenis.on("scroll", ScrollTrigger.update);

    // Tie Lenis into GSAP's RAF
    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    // Keep ScrollTrigger measurements fresh
    const refresh = () => {
      lenis.resize?.();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", refresh);

    // Initial refresh after mount
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("resize", refresh);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
