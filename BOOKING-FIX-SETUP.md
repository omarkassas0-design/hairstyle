# Booking page update

## Files updated
- `src/app/booking/page.tsx`: refreshed responsive booking interface, clearer service-load errors, and retry action.
- `src/app/globals.css`: mobile-first booking styles and accessible input sizing.
- `src/app/api/public/services/route.ts`: public services endpoint now uses the server service-role client when configured, or the Supabase anon key with existing public-read RLS policies as a safe fallback.
- `src/lib/supabase.ts`: separated server-only elevated access from public RLS-bound read access.

## Required Cloudflare environment variables
Set these in Worker Settings > Variables and Secrets:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (Secret; required for availability calculations, booking creation, and admin operations)

Never put `SUPABASE_SERVICE_ROLE_KEY` in a `NEXT_PUBLIC_` variable or browser code.

## Database
Apply the migrations in `supabase/migrations/` in order. The public services endpoint depends on the `public active services` SELECT policy from `0001_core.sql`. Add services in the admin panel and ensure `is_active = true`.

## Important verification
A production build and live Supabase/Cloudflare request test have not been run in this environment. After setting the variables and applying migrations, verify:
1. `GET /api/public/services` returns HTTP 200 and a `services` array.
2. `GET /api/availability?serviceId=<active-service-uuid>&date=YYYY-MM-DD` returns HTTP 200.
3. A test booking can be created and appears in the admin panel.
