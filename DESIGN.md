# Rawan HairStyle — Design System

## Product-specific direction

**Soft Editorial Luxury / Modern Feminine Luxury.** The site should feel like a considered hair editorial, not a generic salon template. One visual moment leads each screen; the rest of the interface stays quiet and useful.

## Brand tokens

| Token | Value | Role |
|---|---|---|
| Ivory | `#F7F3ED` | Main canvas |
| Champagne | `#E7D8C9` | Soft secondary surfaces |
| Taupe | `#B69B82` | Accent and fine detail |
| Mocha | `#665044` | Supporting text and secondary blocks |
| Espresso | `#29231F` | Primary text and actions |

- Arabic: Alexandria (or IBM Plex Sans Arabic if supplied locally).
- English display: Cormorant Garamond.
- English interface/body: Manrope.
- Arabic is the default locale and uses RTL. English uses LTR. Numbers, phone values, references, and date/time values should use explicit direction where needed.

## Layout and composition

- Mobile-first, beginning at 320px. Required review widths: 320, 360, 375, 390, 414, 430, 768, 1024, 1440.
- Homepage: campaign-led hero, editorial introduction, service menu, portfolio, founder, salon experience, booking call-to-action, footer.
- Avoid repeating identical card grids. Use editorial spacing, varied but aligned composition, strong typography, and one memorable visual per page.
- Booking is a focused task flow: service → stylist → date → live time slots → customer details → confirmation.
- No account wall and no online-payment claim. Payment is at the salon until a verified provider is enabled.

## Interaction and motion

- Buttons have explicit hover, focus-visible, active, and disabled states. Motion uses transform/opacity only; no `transition: all`.
- Keep motion quiet and short. Respect `prefers-reduced-motion`.
- No animation of layout dimensions or positional properties. Avoid decorative motion that competes with the booking action.
- Errors stay visible beside the relevant task, preserve entered data, and explain what the user can do next.

## Content and trust

- Never invent services, prices, staff, hours, address, reviews, credentials, or salon portfolio images.
- Empty service/gallery/review states must be honest and guide the owner to add real content.
- Campaign imagery must be supplied by the salon or explicitly licensed stand-in imagery; never imply stock imagery is the salon's own work.

## Accessibility and resilience

- Semantic landmarks and headings, keyboard-accessible controls, visible focus, labels, useful error announcements, and 44–48px minimum touch targets.
- Arabic/English layouts must survive long labels, zoom, browser text scaling, and narrow widths without clipping or horizontal overflow.
- Maintain contrast on ivory/champagne surfaces. Icons that do not convey meaning are decorative; icon-only controls need accessible labels.

## Implementation references consulted

The project direction draws on Anthropic Frontend Design, UI UX Pro Max, Impeccable, Hallmark, Taste Skill, Emil Kowalski Design Engineering, RC’s Frontend Skill, Vercel Web Design Guidelines, and Chrome Modern Web Guidance. Hairline-create/adopt was reviewed as a specialized SVG/interactive-figure workflow, but is not applicable to the current salon booking interface without a concrete illustration task. Astryx is not added as a dependency because this project already uses a lightweight custom token system and does not need a second component runtime. 21st.dev components are not imported without an authenticated catalog/component retrieval step. These are reference principles, not tools installed into this repository; their standalone CLIs and browser checks have not been run here.
