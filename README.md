# Kurvex website

The public site for Kurvex Agency, Sulaymaniyah: websites, mobile apps and ERP systems.
A static site built with [Astro](https://astro.build) in three languages (English, Kurdish, Arabic).
No backend; the contact form opens WhatsApp with the message already written.

## Run it locally

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # writes the finished site to dist/
npm run preview    # serves dist/ the way GitHub Pages will
npm run check      # type-checks the components and scripts
```

Node 22.23 or newer is required (Node 24 is used in CI).

## Pages

Every page exists once per language under `/en/`, `/ku/` and `/ar/`.
The root `/` opens the English site; visitors switch language with the EN / KU / AR links in the header and footer.

| Page            | File                                  |
| --------------- | ------------------------------------- |
| Home            | `src/pages/[lang]/index.astro`        |
| Services        | `src/pages/[lang]/services.astro`     |
| Work (list)     | `src/pages/[lang]/work/index.astro`   |
| Work (project)  | `src/pages/[lang]/work/[slug].astro`  |
| About           | `src/pages/[lang]/about.astro`        |
| Contact         | `src/pages/[lang]/contact.astro`      |
| Not found       | `src/pages/404.astro`                 |

## Change the content

| What                                              | Where                                                   |
| ------------------------------------------------- | ------------------------------------------------------- |
| Phone numbers, WhatsApp, address, map link        | `src/data/site.ts`                                      |
| Social media links                                | the `social` list in `src/data/site.ts`                 |
| All text, per language                            | `src/i18n/en.ts`, `src/i18n/ku.ts`, `src/i18n/ar.ts`    |
| Projects shown under Work (name, text, tech)      | `src/data/projects.ts`                                  |
| Technology logos in the marquee                   | `src/data/tech.ts`                                      |
| Services list, FAQ, process steps, values         | the `services`, `process` and `values` parts of each `src/i18n/*.ts` |
| Sample product screens (ERP, shop, app)           | `src/components/mocks/`                                 |
| Colours, type, spacing                            | `src/styles/global.css`                                 |
| Logo mark (SVG)                                   | `src/components/Mark.astro`, `src/components/BigMark.astro`, `public/favicon.svg` |
| Motion (smooth scroll, reveals, pinned sections)  | `src/scripts/app.ts`; the hero background is `src/scripts/aurora.ts` |

The three dictionaries share one shape, so adding a text to `en.ts` without adding it to `ku.ts` and `ar.ts` fails `npm run check`.

To add a project: add an entry to `src/data/projects.ts` with text in all three languages, and pick one of the three mock screens (or add a new one under `src/components/mocks/`).

## Publish on GitHub Pages

1. Create a repository on GitHub and push this folder to its `main` branch.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` now runs `.github/workflows/deploy.yml`, which builds the site and publishes it.

The workflow works for both kinds of Pages site:

- `yourname.github.io` repository → served at `https://yourname.github.io/`
- any other repository name → served at `https://yourname.github.io/repo-name/`

### Custom domain

When you have a domain such as `kurvex.com`:

1. Add the domain under **Settings → Pages → Custom domain** and point its DNS at GitHub Pages.
2. Add a file `public/CNAME` containing the domain.
3. In `.github/workflows/deploy.yml`, replace the two `env` values with `SITE: https://kurvex.com` and `BASE: /`.
