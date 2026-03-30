
# Feature: Multilingual Health Check Website (Next.js)

## Overview
A multilingual, premium medical‑concierge website built using Next.js and designed for deployment on Vercel. The platform provides international clients with access to high‑quality health check services, specialist-reviewed results, and a structured content system extracted into markdown files. All content (hospital introduction, services, experts) is sourced from markdown and images previously extracted from Word documents.

## Success Criteria
- [ ] All tasks complete
- [ ] All tests passing
- [ ] Build succeeds
- [ ] No blockers

## Tasks

### Task‑001: Setup Foundation
*Priority*: High  
*Estimated Iterations*: 1–2

**Acceptance Criteria:**
- [ ] Project structure created following Next.js App Router
- [ ] i18n configuration implemented (EN default, CN, FR, DE)
- [ ] Markdown loading system functional
- [ ] Initial commit with README

**Verification:**
```bash
npm run build
# Build should succeed without errors
```

---

### Task‑002: Home Page
*Priority*: High  
*Estimated Iterations*: 2–3

**Acceptance Criteria:**
- [ ] Hero section with premium branding
- [ ] Advantages displayed (Two‑day check, VIP passage, Specialists review)
- [ ] Navigation links working
- [ ] Multilingual content implemented
- [ ] Responsive layout

**Verification:**
```bash
# Manual test each language:
/en
/cn
/fr
/de
```

---

### Task‑003: Hospital Page
*Priority*: High  
*Estimated Iterations*: 1–2

**Acceptance Criteria:**
- [ ] Markdown (/hospital/`hospital.md`) refined, structured and rendered into structured page
- [ ] Images (/hospital/*.png) displayed in gallery format
- [ ] Sections validated (overview, facilities, equipment, environment)

**Verification:**
```bash
npm run dev
# Check /hospital page visually
```

---

### Task‑004: Experts Page
*Priority*: Medium  
*Estimated Iterations*: 1–2

**Acceptance Criteria:**
- [ ] Experts rendered from `experts.md`
- [ ] Image + name + title + specialty + biography
- [ ] Responsive grid layout

**Verification:**
```bash
npm run dev
# Check /experts
```

---

### Task‑005: Services Page & Dynamic Routing
*Priority*: Medium  
*Estimated Iterations*: 2–3

**Acceptance Criteria:**
- [ ] /service/services.md refined, structured, parsed and displayed
- [ ] Dynamic route `/services/[slug]` implemented
- [ ] Placeholder pages created for future Reveal.js slides and videos
- [ ] Multilingual support for all sections

**Verification:**
```bash
# Check example dynamic page
/services/heart-disease
```

---

### Task‑006: Multilingual System
*Priority*: High  
*Estimated Iterations*: 2–3

**Acceptance Criteria:**
- [ ] Language switcher working
- [ ] Localized routing (/en, /cn, /fr, /de)
- [ ] Content loads correctly per language
- [ ] Config stored in /i18n/config.ts

**Verification:**
```bash
# Validate translations loaded properly
```

---

### Task‑007: Deployment on Vercel
*Priority*: High  
*Estimated Iterations*: 1

**Acceptance Criteria:**
- [ ] Project pushed to GitHub
- [ ] Vercel build pipeline succeeds
- [ ] Environment variables (if any) configured
- [ ] Production site renders correctly

**Verification:**
```bash
# Check Vercel logs
https://vercel.com/dashboard
```

---

## Technical Constraints
- Framework: Next.js (App Router)
- Language: TypeScript
- Content Format: Markdown + MDX
- Deployment: Vercel
- No Word files processed at runtime; all images and text must be extracted
- Must support future Reveal.js slide embedding

---

## Dependencies
- Next.js
- React
- next-mdx-remote or MDX compiler
- Optional: TailwindCSS
- Localization: next-intl or custom i18n router

---

## Out of Scope
- Payment system
- Booking system
- User authentication
- CMS backend
- AI chatbot integration
- Advanced analytics dashboard

---
