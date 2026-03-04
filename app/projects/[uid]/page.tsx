import { createClient } from "@/lib/prismicio";
import Image from "next/image";
import Link from "next/link";

export default async function ProjectPage({ params }: { params: { uid: string } }) {
  const client = createClient();
  const project = await client.getByUID("project", params.uid);

  const title = project.data?.title ?? project.uid;
  const year = project.data?.year ?? null;
  const role = project.data?.role ?? null;
  const excerpt = project.data?.excerpt ?? null;
  const imageUrl = project.data?.featured_image?.url ?? null;

  return (
    <main className="pt-28 md:pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-900">
          ← Back
        </Link>

        <h1 className="mt-6 text-4xl md:text-5xl font-semibold tracking-tight">{title}</h1>

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-zinc-500">
          {year ? <span>{year}</span> : null}
          {role ? <span>{role}</span> : null}
        </div>

        {excerpt ? <p className="mt-6 text-zinc-700">{excerpt}</p> : null}

        {imageUrl ? (
          <div className="mt-10 overflow-hidden rounded-3xl border border-zinc-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageUrl} alt="" className="w-full h-auto" />
          </div>
        ) : null}

        <div className="mt-10 prose prose-zinc max-w-none">
          {/* Keep this simple for now. If you want rich content, add slices and render them. */}
          <p>
            Add your project details in Prismic. If you want this page fully slice-driven,
            I can wire in Slice Zone rendering next.
          </p>
        </div>
      </div>
    </main>
  );
}
