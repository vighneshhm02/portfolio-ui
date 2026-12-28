# Vighnesh H M — Portfolio

A single-page application portfolio built with React, React Router, Vite, and
Tailwind CSS. The design is monochrome, responsive, and supports light and dark
themes.

## Routes

| Path               | Page                                        |
| ------------------ | ------------------------------------------- |
| `/`                | Intro, skills, and contact information      |
| `/blog`            | Writing list with titles and publish dates  |
| `/blog/:slug`      | Individual essay                            |
| `/projects`        | Project details                             |
| `/experience`      | Work history, education, and achievements   |
| `/contact`         | Contact details                             |
| `*`                | Not-found page                              |

## Local development

Requires Node 22.12 or newer.

```bash
npm install
npm run dev
```

Build and preview the production output:

```bash
npm run build
npm run preview
```

## Editing content

| What                                          | Where                          |
| --------------------------------------------- | ------------------------------ |
| Profile, skills, projects, experience, links  | `src/data/site.js`             |
| Blog titles, dates, excerpts, and essays      | `src/data/posts.js`            |
| Pages and routes                              | `src/pages/`, `src/App.jsx`    |
| Colors, fonts, and shared styles              | `src/index.css`                |
| Favicon and self-hosted fonts                 | `public/`                      |

The four blog posts are sample essays written from the experience and projects
in the résumé. Replace them in `src/data/posts.js` when publishing your own
writing. The phone number from the résumé is intentionally not included.

## Deployment

The workflow in `.github/workflows/deploy.yml` runs `npm ci` and `npm run build`
on every push to `main`, then deploys `dist/` to GitHub Pages. Enable
**Settings → Pages → Source → GitHub Actions** in the repository.

`public/CNAME` points to `visionofv.com`. The Vite config copies the built
`index.html` to `404.html` so direct visits to client-side routes work on GitHub
Pages.
