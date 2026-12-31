# CP Lau Trainer Site

This is a static website built with Astro. Content is edited in Sveltia CMS at `/admin`, and the site is hosted for free on Cloudflare Pages.

## Run locally

```bash
npm install
npm run dev      # site: http://localhost:4321  admin: http://localhost:4321/admin/index.html
npm run build    # output in dist/
```

## Where content lives

| What | File / folder | Edited in /admin under |
|---|---|---|
| Courses | `src/content/courses/*.md` | Courses |
| Events | `src/content/events/*.md` | Events |
| Testimonials | `src/content/testimonials/*.md` | Testimonials |
| WhatsApp, phone, email, homepage text, credentials | `src/content/settings/site.json` | Pages & Settings → Site settings |
| About page | `src/content/about/about.md` | Pages & Settings → About page |
| Gallery photos | `src/content/gallery/gallery.json` | Pages & Settings → Gallery |
| Uploaded images | `public/uploads/` | (any image field) |
| Button and menu wording | `src/i18n/en.json` | developer only |

The WhatsApp number and email are currently sample values (`60123456789`, `hello@example.com`). Change them once in **Site settings** and every button and page updates.

## Deploy

1. **GitHub:** create a repository (for example `cp-lau-trainer-site`) and push this folder to the `main` branch.
2. **CMS config:** in `public/admin/config.yml`, set `backend.repo` to `your-github-username/cp-lau-trainer-site`.
3. **Cloudflare Pages:** go to Workers & Pages → Create → Pages → Connect to Git and pick the repository.
   - Framework preset: Astro
   - Build command: `npm run build`
   - Output directory: `dist`
4. **Domain:** add the custom domain in Cloudflare Pages, then set `site` in `astro.config.mjs` to that domain.
5. **CMS login:** open `https://yourdomain/admin` and choose **Sign in with GitHub** (you can use a GitHub personal access token with repo scope). To let CP Lau edit, invite the trainer's GitHub account to the repository as a collaborator with Write access.
6. **Enquiry form (optional):** create a free Formspree or Tally form and paste its endpoint URL into Site settings → *Enquiry form endpoint*. If you leave it blank, the form opens the visitor's email app instead.

Every save in `/admin` creates a GitHub commit. Cloudflare then rebuilds the site, and the change is live in about 1–2 minutes.

## Optional: review before publish

In `public/admin/config.yml`, uncomment `publish_mode: editorial_workflow`. Changes then go through Draft → Ready → Published before they appear on the site.

## Adding Mandarin later

1. In `astro.config.mjs`, add `'zh'` to `i18n.locales`.
2. Copy `src/i18n/en.json` to `src/i18n/zh.json`, translate it, and register it in `src/i18n/index.ts`.
3. Move the content into `en/` and `zh/` subfolders. Uncomment the `i18n` block in `public/admin/config.yml` and add `i18n: true` to each collection.
4. Add `/zh/` page routes and a language switcher in the header.

English web addresses stay the same throughout.

## Hosting on GitHub Pages (alternative to Cloudflare Pages)

Free GitHub Pages needs a **public** repository. The workflow in `.github/workflows/deploy.yml` builds and deploys the site on every push to `main`.

1. In `.github/workflows/deploy.yml`, replace `YOUR-USERNAME` with your GitHub username (lower case).
2. Push the project to GitHub.
3. Go to the repository → Settings → Pages → Source: **GitHub Actions**.
4. The site appears at `https://<username>.github.io/cp-lau-trainer-site/` after the workflow finishes (Actions tab).
5. With a custom domain: set `SITE_URL` to the domain, delete the `SITE_BASE` line, and add the domain under Settings → Pages → Custom domain.
