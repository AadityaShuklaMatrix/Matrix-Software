# Matrix Software

A responsive company website built with React, TypeScript, and Vite. The Google Form link is not available yet, so the survey action stays disabled until the real URL is supplied.

## Run locally

```powershell
npm ci
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

## Phased roadmap

1. **Public website (current):** deliver the responsive company site, approved Friction Map direction, accessible navigation, and a clearly unavailable survey action. Cloudflare Pages hosts the frontend; keep GitHub Pages as a fallback until the Cloudflare deployment and domain are verified.
2. **Backend and authentication:** first define user roles, account flows, data ownership, and retention. Then implement the agreed Supabase schema, row-level security, and authentication, with tests for access boundaries.
3. **Domain cutover:** connect `matrixsoftware.tech` to Cloudflare Pages and verify HTTPS and redirects before relying on the custom domain. Supabase remains the planned backend; its custom domains are for project APIs, not frontend hosting.

## Deploy with Cloudflare Pages

For the Cloudflare Pages Git integration, use the repository root, build command `npm run build`, output directory `dist`, and production branch `main`. New pushes to `main` build and deploy the site automatically.

The workflow in `.github/workflows/pages.yml` remains available as a GitHub Pages fallback until the Cloudflare deployment and custom domain are verified.
