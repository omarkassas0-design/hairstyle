# Rawan HairStyle — bilingual salon website and booking foundation

Next.js App Router + TypeScript + Supabase. Arabic is the default (RTL); English is available (LTR). The visual direction is Soft Editorial Luxury / Modern Feminine Luxury.

## Included in this build
- Editorial responsive homepage with the agreed brand tokens and bilingual copy.
- Public service menu connected to Supabase; it displays only real active services entered by the salon.
- Functional booking flow: service, any available stylist or a selected stylist, date, live time slots, customer details, server-side confirmation, and booking reference.
- Availability calculation using staff eligibility, weekly hours, confirmed appointments, breaks, holidays, blocked slots, service duration/buffer, minimum notice, and booking horizon.
- Database-side booking revalidation and an exclusion constraint preventing overlapping active appointments for the same stylist.
- Hashed-IP booking rate limit (5 booking submissions per 10 minutes); raw IP addresses are not stored.
- Admin login and a starter dashboard for appointments, appointment status updates, service list, and Realtime refresh.
- Supabase SQL schema, RLS policies, server-only service-role client, product/design/agent notes, and release checklist.

## Setup
1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and fill the Supabase URL, anon key, and service role key. `SUPABASE_SERVICE_ROLE_KEY` is server-only and must never use a `NEXT_PUBLIC_` prefix.
3. Run `supabase/migrations/0001_core.sql` in the Supabase SQL Editor.
4. Create the salon owner in Supabase Auth, then insert the matching profile:
   ```sql
   insert into public.profiles(id,full_name,role,is_active)
   values('AUTH_USER_UUID','Salon Owner','owner',true);
   ```
5. Enter the salon's real services/prices, staff, staff-service mappings, working hours, breaks, holidays, and blocked periods. Weekday numbering: Sunday=0 through Saturday=6.
6. Run:
   ```bash
   npm install
   npm run typecheck
   npm run build
   npm run dev
   ```

## API
- `GET /api/public/services`
- `GET /api/availability?serviceId=UUID&date=YYYY-MM-DD`
- `POST /api/bookings` with `{serviceId,staffId,startsAt,customerName,customerPhone,customerEmail?,notes?}`

## Not production-complete yet
The admin interface is a starter dashboard, not the full CMS/calendar/staff-management suite. Customer history, full schedule editing, gallery/review management, policies pages, payment ledger UI, and full notification automation are not implemented. Online deposits, WhatsApp, and email delivery are deliberately disabled; do not claim these work until real providers, merchant eligibility, credentials, verified webhooks, and delivery logs are implemented.

Before launch, configure Supabase and all real salon data, then complete every item in `QA-CHECKLIST.md`. The code was syntax-parsed in this environment, but dependency installation timed out because the npm registry could not be reached; a full TypeScript typecheck and production build have therefore **not** been verified here.
