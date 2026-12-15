# Sayar public website

The landing page and blog for **usesayar.com**. The merchant application stays at **app.usesayar.com**, maintained in the separate `Sayar-Digital/sayar-web` repository. This repository produces static files; it has no application server, database or merchant authentication.

This repository replaces the older starter with the current public website, including its four blog posts and branding. Existing repository history is preserved. The extraction comes from application revision `30b448a77554e1deb8ebaf0c15de9598ee34867a`.

## Development

Use Node 22.12 or newer and pnpm 9:

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm dev
corepack pnpm test
corepack pnpm build
corepack pnpm preview
```

`dist/` is the entire deployable website. It does not need an API URL, credentials, merchant session, database or backend image. The walkthrough form retains its existing validated `mailto:` behavior.

```text
src/
  App.tsx                    public routes and missing-page fallback
  config.ts                  explicit merchant app origin
  components/AppRedirect.tsx compatibility links to app-owned pages
  pages/landing/             current landing page and contact validation
  pages/blog/                index, article renderer and four posts
  styles/                    shared public-site styling
  assets/blog/               article illustration
  test/                      browser-like test setup
public/                      favicon and app icons
.github/workflows/ci.yml      website tests, build and downloadable artifact
```

## Links and hosting

`VITE_APP_ORIGIN` defaults to `https://app.usesayar.com`. A local or isolated staging build can set it to the corresponding application origin. It is public build configuration, never a secret. Existing `/login`, `/signup`, password-reset, `/privacy` and `/terms` links lead to the app; legal text retains one owner there. Query strings and fragments survive browser redirects.

Serve `/`, `/blog` and `/blog/:slug` from `dist/` with an SPA fallback to `index.html`. The app also retains redirects for old `app.usesayar.com/blog/...` bookmarks. The website makes no API requests. Existing public `/api/*` integrations must retain their existing backend route when changing hosting.

The retained Vercel and Netlify configurations now build static files only, preserve production app redirects and proxy the existing `/api/*` route. Their redirect destinations target production; isolated staging must override those host rules as well as `VITE_APP_ORIGIN` before testing cross-site flows. Neither hosting provider is required: the existing Nginx host can serve the same artifact. Main may be deployed automatically by an existing hosting integration, so this branch must be reviewed before merging.

## Rollout order

1. Build and verify this exact website revision on an isolated preview/staging URL. Verify landing, all four posts, mobile navigation, contact validation and app links.
2. Prepare the independent public static root and preserve existing TLS, browser headers, legal/auth redirects and `/api/*` proxying. The coordinated Nginx configuration and app-removal candidate are reviewed in the app repository.
3. Obtain approval for the exact production release and host change. Publish and verify the website before removing its old copy from the application deployment.
4. Verify public and app URLs independently. Keep the previous public artifact and host configuration for rollback; once the app copy is removed, point rollback at the retained artifact rather than the app's newer build.

The independent static website was verified on staging and released to production on 15 December 2026. The website artifact came from successful CI run 49629502095 at source `a6ff9e6`; subsequent documentation updates do not change that artifact. The owner approved a staged static-file release. The CI workflow validates and uploads website artifacts; it does not deploy the business backend.

## Candidate verification

The local candidate passes 18 unit/routing tests, a frozen-lockfile install and the TypeScript/Vite build. Chrome checks cover the landing page, blog index, all four posts and missing-page fallback at desktop and phone widths, plus menu/contact validation and app links. No business API requests or browser page errors were observed. Sampled typography, colors and dimensions match the current public site. Staging and production subsequently passed the same 14 desktop/phone public-page checks plus app/auth/legal redirects, browser headers and API-proxy health. The public website makes no merchant API calls. The app and its business backend remain independently owned.
