"use client";

import { useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type ProjectIndexItem = {
  id: string;
  uid: string;
  title: string;
  year: string | number | null;
  role: string | null;
  excerpt: string | null;
  imageUrl: string | null;
};

export default function ProjectIndex({ projects }: { projects: ProjectIndexItem[] }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const hasProjects = projects?.length > 0;

  useEffect(() => {
    if (!wrapRef.current) return;

    const ctx = gsap.context(() => {
      // Animate each row on enter
      ScrollTrigger.batch(".project-row", {
        start: "top 85%",
        onEnter: (batch) =>
          gsap.fromTo(
            batch,
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, ease: "power2.out", stagger: 0.08 }
          ),
      });

      // Optional: highlight active row around center
      const rows = gsap.utils.toArray<HTMLElement>(".project-row");
      rows.forEach((row) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => {
            row.classList.toggle("is-active", self.isActive);
          },
        });
      });
    }, wrapRef);

    return () => ctx.revert();
  }, [projects]);

  if (!hasProjects) {
    return (
      <div className="rounded-3xl border border-zinc-200 p-6 text-zinc-600">
        No projects found yet. Create a <span className="font-medium">project</span> custom type in
        Prismic and publish your first document.
      </div>
    );
  }

  return (
    <div ref={wrapRef}>
      <ul className="mx-auto max-w-4xl">
        {projects.map((p, idx) => (
          <li key={p.id}>
            <Link
              href={`/projects/${p.uid}`}
              className="project-row group block py-7 md:py-9 border-b border-zinc-200 opacity-0"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <div className="flex items-baseline gap-3">
                    <h3 className="text-2xl md:text-3xl font-semibold tracking-tight truncate">
                      {p.title}
                    </h3>
                    <span className="text-sm text-zinc-400 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm text-zinc-500">
                    {p.year ? <span>{p.year}</span> : null}
                    {p.role ? <span>{p.role}</span> : null}
                  </div>

                  {p.excerpt ? (
                    <p className="mt-3 text-zinc-600 max-w-2xl">
                      {p.excerpt}
                    </p>
                  ) : null}

                  <div className="mt-4 text-sm text-zinc-600 group-hover:text-zinc-950 transition-colors">
                    View project →
                  </div>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {/* Active-state styling */}
      <style jsx global>{`
        .project-row.is-active h3 {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}
