# Veyamera Advisory — Strategy, Design System, SEO & Launch

## 1. Positioning & messaging
- **Position:** The independent advisor bridging technology, business, and capital.
- **Promise:** Bringing clarity to complexity, depth to decisions, and deliberate precision to transformation.
- **Pillars:** independent perspective · technical depth + commercial understanding · evidence-based analysis · grounded in execution · tailored engagements · long-term enterprise value.
- **Not:** an IT outsourcer, dev agency, or generic AI consultancy.
- **Primary headline:** Vision Woven into Value
- **Alternative headlines (to test):**
  - "The independent view on technology, AI, and value."
  - "Technology decisions, examined without an agenda."
  - "Where technology meets capital, judgment matters."

## 2. Sitemap
Home · About · Advisory Services (anchors: due-diligence, ai-strategy, technology-strategy, executive-advisory) · Who We Serve · Insights (+ articles) · Contact · Privacy.
Primary nav: About, Advisory Services, Who We Serve, Insights, + CTA "Start a Conversation".

## 3. Design system (Direction A: "The Ledger")
- Tokens live in `src/styles/global.css` (palette from the brief).
- Type: Cormorant Garamond (display) + Inter (body). Self-host before launch.
- Layout: asymmetric 4/7 editorial splits, numbered lists, thin gold rules, full-bleed Petrol/Indigo bands, sparse geometric line motif (`Geometry.astro`).
- Contrast: Ivory on Petrol/Indigo and Indigo on Ivory pass AA. Mystic Jade (#467B73) eyebrow text on Ivory is ~4.5:1; verify at final sizes. Gold text only on dark backgrounds.
- Motion: one subtle reveal, disabled under `prefers-reduced-motion`.

## 4. Content status
All copy is generic and claim-free. **Verified input required:** founder profile, credentials, contact email, privacy policy, any testimonials/case studies (none included).

## 5. SEO recommendations
- Set real domain in `astro.config.mjs` and `robots.txt`.
- Add a 1200×630 OG image and `og:image`; link verified LinkedIn in the Organization JSON-LD (`sameAs`).
- Publish 6–10 substantive insights before promoting; target decision-led queries (e.g. "technology due diligence for private equity").
- Add `Person` schema for the founder once verified; Service schema per service if desired.
- Submit `sitemap-index.xml` to Search Console.

## 6. Launch-readiness checklist
- [ ] Founder bio, photo, credentials supplied and approved
- [ ] Contact email and `PUBLIC_FORM_ENDPOINT` configured; form tested incl. spam handling
- [ ] Privacy notice completed by counsel; consider cookie/analytics stance (none currently)
- [ ] Fonts self-hosted (removes third-party request)
- [ ] OG image, favicon set, real domain, HTTPS, security headers (CSP, HSTS)
- [ ] Accessibility audit (keyboard, screen reader, contrast, mobile nav at 320px)
- [ ] Lighthouse ≥ 95 across categories
- [ ] Remove or publish draft insight; at least a few real articles live
- [ ] 404 page and redirects
