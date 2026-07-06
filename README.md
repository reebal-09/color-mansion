# Color Mansion

A cute React + Vite surprise website where someone enters a mansion, visits an art room, and opens a coloring book by tapping or pressing any key.

## Run locally

```bash
npm install
npm run dev
```

Open the local link shown in the terminal, usually:

```txt
http://localhost:5173/
```

## Build locally

```bash
npm run build
```

## GitHub Pages live deployment

This ZIP already includes:

```txt
.github/workflows/deploy.yml
vite.config.js
```

Use these steps:

1. Replace your project files with these files.
2. Push everything to a GitHub repository named `color-mansion`.
3. In GitHub, open the repository.
4. Go to `Settings` → `Pages`.
5. Under `Build and deployment`, set `Source` to `GitHub Actions`.
6. Go to the `Actions` tab and wait for the deployment to finish.

Your live link should look like:

```txt
https://YOUR_USERNAME.github.io/color-mansion/
```

Important: if your GitHub repository name is not `color-mansion`, edit `vite.config.js` and change:

```js
base: "/color-mansion/"
```

to:

```js
base: "/YOUR_REPO_NAME/"
```

## Main files

- `src/App.jsx` — main screens and coloring logic
- `src/App.css` — full design
- `src/assets/` — SVG images used by the website
- `.github/workflows/deploy.yml` — GitHub Pages auto-deploy workflow
