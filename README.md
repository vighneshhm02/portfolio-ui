# Portfolio

A placeholder portfolio site. No build step, no dependencies — plain HTML, CSS,
and JavaScript, configured for GitHub Pages.

## Local preview

Any static server works. For example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy to GitHub Pages

1. Create an empty repo on GitHub (no README, so the first push is clean).
2. Point this directory at it and push:

   ```bash
   git init -b main
   git remote add origin git@github.com:<you>/<repo>.git
   git add .
   git commit -m "Initial portfolio"
   git push -u origin main
   ```

3. In **Settings → Pages**, set **Source** to **GitHub Actions**.
4. The `deploy.yml` workflow publishes the site on every push to `main`. The
   URL shows up in the workflow run summary.

`404.html` is served for unknown paths, and `.nojekyll` stops Jekyll from
ignoring anything.

## Customizing

| What              | Where                                        |
| ----------------- | -------------------------------------------- |
| Content           | `index.html`                                  |
| Styling, colors   | `assets/css/style.css` (`:root` variables)    |
| Behaviour, form   | `assets/js/main.js`                           |
| Favicon           | `assets/favicon.svg`                          |

Colors, spacing, and fonts all live in the `:root` custom properties, so
re-theming the whole site means editing the first dozen lines of the CSS.

The contact form is a demo: it validates input and shows a confirmation, but
makes no network request. Point it at Formspree or a serverless function when
you want real submissions.

Social links and email are placeholder values under `#contact`.