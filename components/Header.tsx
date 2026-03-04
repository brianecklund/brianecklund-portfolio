"use client";

import { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import MobileMenu from "@/components/MobileMenu";

type NavLink = { label: string; href: string | null };

export default function Header({
  logoText,
  navLinks,
}: {
  logoText: string;
  navLinks: NavLink[];
}) {
  const [open, setOpen] = useState(false);
  const links = useMemo(
    () =>
      navLinks.map((l) => ({
        label: l.label,
        href: l.href ?? "#",
      })),
    [navLinks]
  );

  // Prevent background scroll when menu is open (Lenis also respects overflow hidden).
  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-5 md:px-8 h-16 flex items-center justify-between">
          <a href="/" className="font-semibold tracking-tight">
            {logoText}
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label="Open menu"
            className={clsx(
              "md:hidden inline-flex items-center justify-center rounded-full border border-zinc-300",
              "h-10 w-10 hover:border-zinc-950 transition-colors"
            )}
            onClick={() => setOpen(true)}
          >
            <span className="sr-only">Open menu</span>
            <div className="flex flex-col gap-1">
              <span className="block h-[2px] w-5 bg-zinc-950" />
              <span className="block h-[2px] w-5 bg-zinc-950" />
              <span className="block h-[2px] w-5 bg-zinc-950" />
            </div>
          </button>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} links={links} />
    </>
  );
}
