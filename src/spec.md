# Specification

## Summary
**Goal:** Build a responsive, multi-page marketing website for ANANDVAN Farmhouse with consistent branding, core informational pages, a booking inquiry contact form, SEO metadata, and integrated static images.

**Planned changes:**
- Create a responsive multi-page site with a shared header navigation and footer across all pages.
- Implement pages: Home (hero + highlights), About, Amenities, Gallery (grid + lightbox/preview), Location/How to Reach, and Contact/Booking Inquiry.
- Add a Contact/Booking Inquiry form with client-side validation that submits via a prefilled `mailto:` link, plus configurable contact details stored in a single constants/config file.
- Define and apply a cohesive rustic/nature visual theme (colors, typography, spacing, buttons, cards), avoiding a generic blue/purple palette.
- Add basic SEO and sharing metadata (title, description, favicon, Open Graph tags/image) using ANANDVAN Farmhouse branding.
- Generate and include required static images under `frontend/public/assets/generated` and reference them in the UI (logo, hero, gallery, location illustration, favicon, OG image).

**User-visible outcome:** Users can browse ANANDVAN Farmhouse pages on any device, view a gallery with image enlargement, see location and amenities information, and send a booking inquiry via their email client from a validated contact form.
