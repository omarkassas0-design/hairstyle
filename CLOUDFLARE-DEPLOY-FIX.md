# Cloudflare deployment fix

## Cloudflare Workers & Pages > hairstyle > Settings > Builds

Set:
- Build command: leave empty / None
- Deploy command: `bun run deploy`
- Root directory: `/`

Do not use `npx wrangler deploy`, `bunx opennextjs-cloudflare deploy`, or `bun run deploy` unless this updated package.json is included in the deployed repository.

## What was corrected
- Added `@opennextjs/cloudflare` 1.21.2 as a runtime build dependency.
- Added `wrangler` 4.176.0 as a dev dependency.
- Added OpenNext preview/deploy scripts.
- Added `open-next.config.ts`.
- Added `wrangler.jsonc` with Worker name `hairstyle`.
- Set `WORKER_SELF_REFERENCE.service` to `hairstyle`, matching the Worker's actual name and fixing the previous mismatch with `rawan-hairstyle`.

## Important
Replace the project files with these updated files and commit/push the whole project before triggering a new Cloudflare build. The Cloudflare deploy command reads `package.json` from the deployed branch. Merely changing the dashboard command without committing these files will not install the required executable.

This package does not include Cloudflare account credentials, Supabase secrets, or any secret values.
