# Agent instructions — Rawan HairStyle

Read `PRODUCT.md`, `DESIGN.md`, and `QA-CHECKLIST.md` before changing the project.

## Non-negotiable project truth
- Rawan HairStyle is in Latakia, Syria. Arabic is the default language and must render RTL; English is LTR.
- The site is mobile-first from 320px. Required widths: 320, 360, 375, 390, 414, 430, 768, 1024, 1440.
- Preserve the Soft Editorial Luxury / Modern Feminine Luxury direction and the existing five brand tokens. Do not introduce generic salon-template styling, excessive cards, pink overload, cheap gold gradients, or default glassmorphism.
- Do not invent salon services, prices, staff, hours, address, reviews, credentials, social accounts, or portfolio photos.
- Do not represent stock imagery as work created by the salon.
- Do not claim online payment, WhatsApp, or email notifications work until the real provider and delivery/webhook path are configured and tested.

## Engineering rules
- Preserve the real Supabase API contracts and RLS. Keep service-role credentials server-only.
- Never trust client-side availability. Recheck booking constraints in the database transaction/RPC.
- Do not weaken the appointment overlap constraint or profile-role policies.
- Keep forms resilient: loading, empty, error, disabled, success, keyboard, and network-interruption states.
- Preserve entered values on recoverable errors.
- Use semantic HTML, labels, accessible names, visible focus, and minimum 44px touch targets.
- Support RTL/LTR, long text, zoom, and narrow screens without horizontal overflow.
- Motion is progressive enhancement: transform/opacity only, short purposeful feedback, and `prefers-reduced-motion` support.
- Do not use `transition: all`; do not animate layout dimensions or positional properties.

## Design and verification workflow
1. Inspect the existing route, data contract, and design tokens before editing.
2. State the visual/interaction change and its acceptance criteria.
3. Implement within the current Next.js/TypeScript/Tailwind/Supabase stack unless a concrete compatibility reason requires otherwise.
4. Check syntax, then run typecheck/build/tests when dependencies and runtime are available.
5. Review the same desktop and mobile breakpoints together; fix observed defects in one bounded pass and recheck once.
6. Report exactly what was tested. Missing dependencies, unavailable browser screenshots, unconfigured Supabase, and untested flows must remain explicitly unverified.

## Reference principles
Use the applicable guidance from Frontend Design, Impeccable, UI UX Pro Max, Hallmark, Taste Skill, Emil Kowalski Design Engineering, RC's Frontend Skill, Vercel Web Design Guidelines, and Chrome Modern Web Guidance. Hairline-create/adopt is for a specific SVG/interactive-figure task, not a default site dependency. Astryx and 21st.dev are optional component/design resources, not mandatory dependencies. Do not install a second design system or component runtime without a demonstrated need.
