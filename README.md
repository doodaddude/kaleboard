# KALEboard AAC — Marketing Landing Page

Static marketing website for **KALEboard AAC (iOS & Android)**, prepared for **GitHub Pages** hosting.

> **Status:** Prepared locally only — nothing has been published or pushed to GitHub.

## Local Preview

```sh
cd /Users/mac/.gemini/antigravity/scratch/kaleboard-website
python3 -m http.server 8765
```

Then open <http://127.0.0.1:8765> in your browser.

## Adding Live App Store & Google Play Links

Before publishing, replace `#download` on the store buttons in `index.html` with your live URLs:
- Hero buttons (`data-store="ios"` and `data-store="android"`)
- Download section links (`id="app-store-link"` and `id="google-play-link"`)

## Publishing to GitHub Pages (When Ready)

1. Create a public GitHub repository (e.g., `doodaddude/kaleboard-site` or `doodaddude/doodaddude.github.io` if using a user site).
2. Add the remote and push the `main` branch:
   ```sh
   cd /Users/mac/.gemini/antigravity/scratch/kaleboard-website
   git remote add origin https://github.com/doodaddude/<YOUR_REPO_NAME>.git
   git push -u origin main
   ```
3. In the repository on GitHub, open **Settings → Pages → Source**, select **GitHub Actions**, and `.github/workflows/pages.yml` will deploy the site automatically.
