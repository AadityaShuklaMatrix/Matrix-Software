# Matrix Software

A lightweight, responsive product page for Matrix Software. It offers the SmartFetch 1.0.2 Windows installer and displays its SHA-256 checksum. The installer is not digitally signed. The site is plain HTML and CSS, with no build step or runtime dependencies.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server.

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the repository root to GitHub Pages whenever changes are pushed to `main`.

1. Push this project to a GitHub repository on the `main` branch.
2. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**.
3. The workflow will publish the site; its URL will appear in the repository's **Deployments** section and Pages settings.
