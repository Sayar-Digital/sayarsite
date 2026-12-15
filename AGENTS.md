# Sayar public website

This repository owns only the public landing page and blog. Preserve their approved design and copy. Business APIs, merchant authentication, legal content and application screens remain in `sayar-web`; do not add a server, database, session provider or private app dependency here.

Use Node 22 and pnpm 9. Run `pnpm install --frozen-lockfile`, `pnpm test` and `pnpm build`. Shared presentation belongs in `src/components/` or `src/styles/`. Never commit secrets, merchant data, internal documents or `.env` files to this public repository.

Prepare review branches. Verify on a staging/preview site before requesting explicit approval for a production merge, domain change or deployment. Existing hosting integrations may deploy main automatically. See README.md for this site's build and rollout instructions; system architecture remains owned by the application repository.
