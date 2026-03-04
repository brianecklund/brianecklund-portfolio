import { createClient } from "@/lib/prismicio";
import ProjectIndex, { ProjectIndexItem } from "@/components/ProjectIndex";
import { asText } from "@prismicio/client";

export default async function HomePage() {
  const client = createClient();

  const projects = await client
    .getAllByType("project", {
      // Newest first, tweak to taste.
      orderings: [{ field: "my.project.year", direction: "desc" }],
      fetchOptions: { next: { revalidate: 60 } },
    })
    .catch(() => []);

  const items: ProjectIndexItem[] = projects.map((p: any) => ({
    id: p.id,
    uid: p.uid,
    title: p.data?.title ?? p.uid,
    year: p.data?.year ?? null,
    role: p.data?.role ?? null,
    excerpt: p.data?.excerpt ?? null,
    // Prismic's image field usually lives at data.featured_image.url
    imageUrl: p.data?.featured_image?.url ?? null,
  }));

  return (
    <main className="min-h-[100svh]">
      {/* Hero */}
      <section className="pt-28 md:pt-32 pb-10 md:pb-14">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="text-zinc-500 text-sm md:text-base">Selected work</p>
          <h1 className="mt-4 text-display font-semibold tracking-tight">
            A simple, scroll-driven portfolio.
          </h1>
          <p className="mt-4 max-w-2xl text-zinc-600">
            Projects are managed in Prismic. Scroll to explore — each item animates into place.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ProjectIndex projects={items} />
        </div>
      </section>

      {/* Lightweight sections for nav anchors */}
      <section id="about" className="border-t border-zinc-200 py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="text-2xl md:text-3xl font-semibold">About</h2>
          <p className="mt-4 max-w-2xl text-zinc-600">
            Add an “About” slice or a field in site_settings if you want this editable in Prismic.
          </p>
        </div>
      </section>

      <section id="contact" className="border-t border-zinc-200 py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="text-2xl md:text-3xl font-semibold">Contact</h2>
          <p className="mt-4 max-w-2xl text-zinc-600">
            Drop your email, socials, or a contact form here.
          </p>
        </div>
      </section>

      <footer className="border-t border-zinc-200 py-10">
        <div className="mx-auto max-w-6xl px-5 md:px-8 text-sm text-zinc-500">
          © {new Date().getFullYear()} — Built with Next.js + Prismic + GSAP + Lenis.
        </div>
      </footer>
    </main>
  );
}
