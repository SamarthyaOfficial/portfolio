# Portfolio

A fast, dark, minimal single-page portfolio built with **Next.js (App Router) + TypeScript + Tailwind CSS**, ready to deploy to Vercel.

---

## ⚡ Fill these in first (placeholders)

Almost all editable content lives in **`src/data/content.ts`**. Search the repo for `{{` and replace every placeholder below.

| Placeholder | Where | What it is |
| --- | --- | --- |
| `{{NAME}}` | `content.ts` | Your full name (hero, nav, footer, SEO, OG image) |
| `{{SITE_URL}}` | `content.ts` | Deployed URL, no trailing slash, e.g. `https://yourname.vercel.app` (powers SEO, canonical, sitemap, OG image resolution) |
| `{{GITHUB_URL}}` | `content.ts` | Your GitHub profile URL |
| `{{LINKEDIN_URL}}` | `content.ts` | Your LinkedIn profile URL |
| `{{EMAIL}}` | `content.ts` | Your email (used in `mailto:` links) |
| `{{DUOCODE_DEMO_URL}}` / `{{DUOCODE_GITHUB_URL}}` | `content.ts` | DuoCode live demo + repo links |
| `{{FLEET_DEMO_URL}}` / `{{FLEET_GITHUB_URL}}` | `content.ts` | Cloud Fleet Platform live demo + repo links |
| `{{PROJECT_DEMO_URL}}` / `{{PROJECT_GITHUB_URL}}` | `content.ts` | Links on the duplicate-me template card |

**Also replace:**

- **`public/Samarthya_Dev_Gupta_Resume.pdf`** — your resume PDF (keep the filename, or update `links.resume` in `content.ts`).

> Tip: if a project doesn't have a live demo or repo yet, delete that `demo:` or `github:` line in `content.ts` and the button simply won't render.

---

## 🛠 Local development

Requires Node 18.18+ (Node 20+ recommended).

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm run start    # serve the production build locally
npm run lint     # ESLint
```

---

## 🚀 Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to **[vercel.com/new](https://vercel.com/new)** and import the repo.
3. Vercel auto-detects Next.js — **no configuration needed**. Click **Deploy**.
4. After the first deploy, copy your live URL and set `site.url` (`{{SITE_URL}}`) in `src/data/content.ts`, then push again. This makes the SEO tags, sitemap, and social preview image resolve to absolute URLs.

CLI alternative:

```bash
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production deploy
```

---

## ✏️ How to edit content

| Want to change… | Edit |
| --- | --- |
| Name, title, intro, about paragraphs, links | `src/data/content.ts` |
| Projects (add/remove/reorder) | the `projects` array in `src/data/content.ts` — duplicate the `placeholder: true` card to add one |
| Skills groups | the `skills` array in `src/data/content.ts` |
| Nav items | the `navItems` array in `src/data/content.ts` (the `id` must match a section `id`) |
| **Accent color** | one line — `--color-accent` in `src/app/globals.css` (emerald by default; electric blue = `56 139 253`) |
| Social preview image | `src/app/opengraph-image.tsx` (regenerates from `content.ts` on build) |
| Favicon | `src/app/icon.svg` |

Add a new project by copying the template object in `src/data/content.ts`:

```ts
{
  title: "My New Project",
  pitch: "One-line pitch.",
  description: "What it does and what you built.",
  tags: ["Next.js", "TypeScript"],
  demo: "https://…",     // optional
  github: "https://…",   // optional
}
```

---

## 📁 Structure

```
src/
├── app/
│   ├── layout.tsx           # SEO + OG/Twitter metadata, font, skip link
│   ├── page.tsx             # assembles sections + JSON-LD structured data
│   ├── globals.css          # theme tokens (dark-only), reduced-motion
│   ├── icon.svg             # favicon
│   ├── opengraph-image.tsx  # generated 1200×630 social card
│   ├── robots.ts            # robots.txt
│   └── sitemap.ts           # sitemap.xml
├── components/              # Nav, Hero, About, Projects, ProjectCard,
│   │                        # Skills, Contact, Footer, Section, Reveal, icons
└── data/
    └── content.ts           # ← all your copy, links, projects, skills
```

---

## ✅ Quality notes

- **Dark-only** by design — no theme toggle.
- **Performance:** self-hosted Inter via `next/font` (no layout shift), static prerendering, ~104 kB first-load JS, tree-shaken Tailwind.
- **Accessibility:** semantic landmarks, labelled sections, keyboard-navigable, visible focus rings, skip-to-content link, AA-contrast palette, `prefers-reduced-motion` respected.
- **SEO:** title/description, Open Graph + Twitter cards, generated social image, `Person` JSON-LD, sitemap, robots.
- Built to score **95+** on Lighthouse Performance and Accessibility. Run a check after deploy: Chrome DevTools → Lighthouse, or `npx unlighthouse --site <your-url>`.
```
