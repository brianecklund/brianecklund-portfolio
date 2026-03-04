"use client";

import { useEffect } from "react";
import clsx from "clsx";
import gsap from "gsap";

export default function MobileMenu({
  open,
  onClose,
  links,
}: {
  open: boolean;
  onClose: () => void;
  links: Array<{ label: string; href: string }>;
}) {
  useEffect(() => {
    if (!open) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".menu-panel",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" }
      );
      gsap.fromTo(
        ".menu-link",
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power2.out", stagger: 0.06, delay: 0.05 }
      );
    });

    return () => ctx.revert();
  }, [open]);

  return (
    <div
      className={clsx(
        "fixed inset-0 z-[60] transition",
        open ? "pointer-events-auto" : "pointer-events-none"
      )}
      aria-hidden={!open}
    >
      <div
        className={clsx(
          "absolute inset-0 bg-zinc-950/40 transition-opacity",
          open ? "opacity-100" : "opacity-0"
        )}
        onClick={onClose}
      />

      <div
        className={clsx(
          "menu-panel absolute inset-x-0 top-0 mx-auto h-[100svh] bg-white",
          "flex flex-col"
        )}
        style={{ opacity: open ? 1 : 0 }}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-zinc-200">
          <span className="font-semibold">Menu</span>
          <button
            type="button"
            className="h-10 w-10 rounded-full border border-zinc-300 hover:border-zinc-950 transition-colors"
            onClick={onClose}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 px-5 py-10">
          <nav className="flex flex-col gap-6">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="menu-link text-3xl font-semibold tracking-tight"
                onClick={onClose}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="mt-12 text-sm text-zinc-500">
            Tip: Add social links here (IG / GitHub / LinkedIn).
          </div>
        </div>
      </div>
    </div>
  );
}
