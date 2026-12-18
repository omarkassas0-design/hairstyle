# Velora unified redesign

## Updated screens
- Public homepage keeps the Velora editorial luxury direction.
- Booking page now uses the same ivory / taupe / espresso palette, typography, borders, form controls, spacing, and responsive behavior.
- Admin sign-in uses the same brand system and a dedicated editorial split layout.
- Admin dashboard uses matching cards, tabs, tables, staff editor, and responsive layouts.
- Testimonials reveal the complete set of currently configured review entries when the visitor hovers over the reviews section. A visible “عرض جميع الآراء” control also opens/closes the panel for keyboard, touch, and click users.

## Functional behavior preserved
- Booking availability and booking submission API calls were not changed.
- Supabase authentication and admin role checks were not changed.
- Staff CRUD, staff-service assignments, weekly hours, active/hidden status, and appointment status updates were not changed.
- No database migration is required for these visual updates.

## Validation
- TypeScript/JSX transpile syntax check passed for the four edited TSX files.
- A full dependency install and production build could not be completed in this environment because `npm install` timed out. Run `npm install`, `npm run typecheck`, and `npm run build` in the project environment before deployment.
