# Next.js + Prismic + Tailwind + GSAP + Lenis Portfolio

This is a simple portfolio scaffold:
- Next.js (App Router)
- Prismic CMS for Projects + site settings
- Tailwind for styling
- GSAP ScrollTrigger for scroll-enter animation
- Lenis for smooth scrolling

## 1) Install
```bash
npm install
```

## 2) Configure environment
Create `.env.local` from `.env.example` and set:

- `NEXT_PUBLIC_PRISMIC_REPOSITORY_NAME=your-repo-name`
- `PRISMIC_ACCESS_TOKEN=` (only if your repo is private)

## 3) Create Prismic types
Create two types in Prismic:

### Custom Type: `project`
Suggested fields:
- title (Key Text)
- year (Key Text or Number)
- role (Key Text)
- excerpt (Key Text)
- featured_image (Image)

### Single Type: `site_settings`
Suggested fields:
- site_title (Key Text)
- logo_text (Key Text)
- nav_links (Group: label (Key Text), link (Link))

Publish at least one `site_settings` document.

## 4) Run
```bash
npm run dev
```

## Deploy to Vercel
- Import the repo in Vercel
- Add the same env vars in Vercel Project Settings
- Deploy

## Notes
- If you want the project detail page to render rich content from Prismic slices, tell me and I’ll wire in Slice Zone rendering.
