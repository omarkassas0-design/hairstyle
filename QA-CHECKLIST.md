# Release QA checklist

## Required before launch
- [ ] Configure Supabase URL, anon key, and server-only service role key.
- [ ] Apply the SQL migration to a clean project and verify every RLS policy.
- [ ] Create the owner profile through the documented secure setup.
- [ ] Enter real services, prices, durations, staff, staff-service mappings, hours, breaks, holidays, and blocked periods.
- [ ] Verify Arabic RTL and English LTR on 320, 360, 375, 390, 414, 430, 768, 1024, and 1440px.
- [ ] Test keyboard-only booking and admin login; confirm visible focus and labels.
- [ ] Test two simultaneous attempts for the same stylist/time; only one may succeed.
- [ ] Test booking horizon, minimum notice, shift boundaries, breaks, holidays, blocked slots, and service eligibility.
- [ ] Verify admin role escalation is impossible for a normal authenticated user.
- [ ] Verify Realtime publication and admin updates in the target Supabase project.
- [ ] Test actual mobile devices and browser zoom; confirm no horizontal overflow.
- [ ] Run `npm run typecheck` and `npm run build` in a network-enabled environment.
- [ ] Add only real salon imagery, contact details, reviews, and social links.

## Not enabled
- Online deposits, payment gateway, WhatsApp automation, and email automation remain disabled until real providers, credentials, merchant eligibility, and verified webhook/delivery flows exist.
