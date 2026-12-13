# Vanshika Painuly · Portfolio

My personal portfolio website: a fast, static, single-page site with a page per project.

Built with **[Astro](https://astro.build)** and **[Tailwind CSS](https://tailwindcss.com)**.
It has light and dark mode, works on phones, is keyboard- and screen-reader-friendly, and ships almost
no JavaScript (about 1.5 KB).

---

## 1. Run it on your computer

**You need:** [Node.js](https://nodejs.org) **version 22 or newer** (check with `node -v`).

```bash
npm install        # first time only: downloads the project's dependencies into node_modules/
npm run dev        # starts a local server at http://localhost:4321 (auto-reloads on save)
```

Stop the server with `Ctrl + C`.

Other commands:

| Command            | What it does                                                          |
| ------------------ | --------------------------------------------------------------------- |
| `npm run build`    | Builds the final website into the `dist/` folder                      |
| `npm run preview`  | Serves the built `dist/` folder locally, to check it before deploying |
| `npm run og-image` | Regenerates the social-share image (see below)                        |
| `npm run resume`   | Regenerates `public/resume.pdf` from `scripts/resume/resume.html`     |

---

## 2. Edit your content

**Almost everything is in one file: [`src/data/profile.ts`](src/data/profile.ts).**
Edit it, save, and the site updates. You don't need to touch the components.

| To change...                                  | Edit                                                           |
| --------------------------------------------- | -------------------------------------------------------------- |
| Name, title, intro, About, email, links       | `person` in `src/data/profile.ts`                              |
| Jobs                                          | `experience` in `src/data/profile.ts`                          |
| Project cards (pitch, tech, status, links)    | `projects` in `src/data/profile.ts`                            |
| Skills, certifications, leadership            | `skills`, `certifications`, `leadership` in `profile.ts`       |
| Paintings and poems                           | `paintings`, `poems` in `profile.ts` + images in `public/images/beyond-code/` |
| Project write-ups (Problem, Solution, ...)    | `src/content/projects/<slug>.md`                               |
| Resume                                        | `scripts/resume/resume.html`, then run `npm run resume`        |
| Domain (for SEO and sitemap)                  | `site.url` in `profile.ts`                                     |
| Colours                                       | Top of `src/styles/global.css`                                 |
| Social-share image                            | `scripts/og-image.svg`, then run `npm run og-image`            |
| Favicon                                       | `public/favicon.svg`                                           |

### Placeholders

Anything written like `<ADD LINK>` or `<ADD PITCH>` is a placeholder. **Placeholders are hidden on the
site automatically**: a GitHub button only appears once its link is real, a pitch only once it's
written, and so on. Search the project for `<ADD` to find everything still to fill in.

In the project Markdown files, placeholders look like `> ✏️ **To add:** ...`. Replace those lines
with your own text.

### Updating the resume

The resume PDF is generated from an HTML page, so it uses the same fonts, colours and doodles as the site.

1. Edit the text in `scripts/resume/resume.html`. It's plain HTML; each section is clearly marked.
2. Run `npm run resume`. This opens the page in a hidden browser and saves `public/resume.pdf`.
   If the content no longer fits on one A4 page, it stops and tells you, so trim some text.
3. Commit both files.

**Never add your phone number**: the resume is publicly downloadable from the site.

The first time on a new computer, download the hidden browser once with `npx playwright install chromium`
(about 150 MB, stored outside the project).

> Tip: `profile.ts` (the website) and `resume.html` are separate. When you change one, update the other.

### Adding a new project

1. Add an entry to `projects` in `src/data/profile.ts` with a new `slug` (e.g. `my-new-app`).
2. Create `src/content/projects/my-new-app.md` (copy an existing one as a template).

The card and the page at `/projects/my-new-app` appear automatically. If you forget step 2, the build
stops with a message telling you which file to create.

### Adding paintings

1. Save photos in `public/images/beyond-code/`. JPG or WebP, ideally **under 300 KB** each
   (resize to about 1200px wide). Big images are the most common reason a site gets slow.
2. In `profile.ts`, update each painting's `src` (e.g. `/images/beyond-code/sunset.jpg`), `title`
   and `alt`. The `alt` text describes the painting for people using screen readers, e.g.
   _"Watercolour of misty pine hills at sunrise"_.

---

## 3. Project structure

```
public/                    Files served as-is (favicon, resume, images, share image)
scripts/                   Generators: share image (og-image) and resume (resume/resume.html)
src/
  data/profile.ts          ⭐ All site content
  content/projects/*.md    Project write-ups (one per project)
  content.config.ts        Tells Astro about the Markdown files
  layouts/BaseLayout.astro The frame of every page: <head>, nav, footer, theme + fade-in scripts
  components/              One file per section (Hero, About, Projects, ...) + small reusable pieces
  pages/index.astro        Home page: stacks the section components
  pages/projects/[slug].astro  Builds one page per project
  pages/robots.txt.ts      Generates /robots.txt
  styles/global.css        Tailwind, colour palette, Markdown and fade-in styles
astro.config.mjs           Astro settings (Tailwind, sitemap, domain)
```

---

## 4. Deploy for free on Vercel

Vercel builds and hosts the site for free, and redeploys it automatically every time you push to GitHub.

### Step 1: Put the code on GitHub

1. Go to [github.com/new](https://github.com/new) and create an **empty** repository
   (e.g. `portfolio`). Don't add a README, .gitignore or licence; this project already has them.
2. In your terminal, inside this folder, connect it and upload your commits
   (replace `<YOUR-USERNAME>`):

   ```bash
   git remote add origin https://github.com/<YOUR-USERNAME>/portfolio.git   # link to GitHub
   git push -u origin main                                                  # upload
   ```

### Step 2: Import it into Vercel

1. Go to [vercel.com](https://vercel.com) and **sign up with your GitHub account**.
2. Click **Add New… → Project**, find your `portfolio` repository and click **Import**.
3. Vercel detects Astro automatically. Leave every setting as it is and click **Deploy**.
4. After about a minute you get a live address like `https://portfolio-xyz.vercel.app`. 🎉

### Step 3: Tell the site its address

1. Copy your Vercel address into `site.url` in `src/data/profile.ts`, e.g.
   `url: 'https://portfolio-xyz.vercel.app',`
2. Commit and push:

   ```bash
   git add -A
   git commit -m "Set site URL"
   git push
   ```

Vercel redeploys automatically. This turns on the sitemap (`/sitemap-index.xml`), full share-preview
URLs and canonical links.

**Optional: custom domain.** In Vercel: Project → Settings → Domains → add your domain and follow
the DNS instructions. Then update `site.url` again.

### Step 4: Check performance (Lighthouse)

1. Open [pagespeed.web.dev](https://pagespeed.web.dev) and paste your live address.
2. It runs Google Lighthouse and scores **Performance, Accessibility, Best Practices and SEO**
   for mobile and desktop. The goal is **90+** in each.
3. If a score is lower, the report lists what to fix. The most likely cause is large images.

**Check the share preview** by pasting your address into a LinkedIn post draft
(or [opengraph.xyz](https://www.opengraph.xyz)). You should see the share image.

---

## 5. Alternative: GitHub Pages

Also free, but needs a little more setup:

1. On GitHub: repository → **Settings → Pages → Source: GitHub Actions**.
2. Add the official Astro deploy workflow: copy the file from
   [Astro's GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/) into
   `.github/workflows/deploy.yml`, then commit and push.
3. Set `site.url` in `profile.ts` to `https://<YOUR-USERNAME>.github.io`.
   - If the repository is **not** named `<YOUR-USERNAME>.github.io`, the site lives in a sub-folder
     (`/portfolio/`) and you must also add `base: '/portfolio'` in `astro.config.mjs`.
     The site's links start with `/`, so they'd need updating too. **This is why Vercel is
     recommended.**

---

## 6. Before you share it: checklist

- [x] `public/resume.pdf` generated (no phone number)
- [x] LinkedIn and GitHub URLs in `profile.ts`
- [ ] Project GitHub/demo links (or leave them as placeholders: they stay hidden)
- [x] Pitches for Bus PS and QR File Share
- [ ] Project write-ups in `src/content/projects/`
- [ ] Your paintings and poems (Beyond Code)
- [x] `site.url` set to your live address
- [ ] PageSpeed Insights: 90+ in all four categories
