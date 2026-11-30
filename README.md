# personal-site

Source for [martin-petrov.com](https://www.martin-petrov.com). React + styled-components, built with Vite.

## Development

Requires Node 18+ (`nvm use` picks it up from `.nvmrc`).

```sh
yarn          # install
yarn start    # dev server on http://localhost:3000
yarn build    # production build into dist/
yarn deploy   # build and publish dist/ to GitHub Pages
```

## Editing content

Most content lives in `src/config/`:

- `about.json` – profile photo and social links
- `contact.json` – email, phone, location
- `portfolio.json` – projects (entries with `timelineItems` are featured; the rest show as cards). Optional `projectUrl` / `githubUrl` add link icons.
- `theme.json` – colors, fonts, type scale, spacing
- `email.json` – EmailJS ids for the contact form

The resume preview and download come from `public/resume/resume.svg` and `public/resume/resume.pdf`.
