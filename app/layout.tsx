import "./globals.css";
import type { Metadata } from "next";
import { createClient } from "@/lib/prismicio";
import Header from "@/components/Header";
import LenisProvider from "@/components/LenisProvider";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "A simple portfolio powered by Next.js + Prismic.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const client = createClient();

  // Safe fallback if settings doc isn't created yet.
  const settings = await client
    .getSingle("site_settings")
    .catch(() => null);

  const logoText =
    (settings?.data as any)?.logo_text ||
    (settings?.data as any)?.site_title ||
    "Your Name";

  const navLinks =
    ((settings?.data as any)?.nav_links as Array<any> | undefined)?.map((l) => ({
      label: l?.label as string,
      href: l?.link?.url as string | null,
    })) ?? [
      { label: "Projects", href: "#projects" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ];

  return (
    <html lang="en">
      <body>
        <LenisProvider>
          <Header logoText={logoText} navLinks={navLinks} />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
