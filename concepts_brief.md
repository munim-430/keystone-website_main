# Optime Architecture Replatforming & B2B Manpower Portal Expansion

* **Author:** Hasibul Munim
* **Date:** 2026-11-24

## Overview

This brief specifies the structural replatforming of `keystoneoverseasbd.com` (Vite 6 + React 19 + Tailwind CSS v4 SPA) modeled on the visual architecture of the 7oroof Optime layout. The portal remains exclusively focused on institutional B2B cross-border manpower recruitment from Bangladesh to Europe and GCC infrastructure corridors.

Key architectural deliverables:
1. **Optime Layout Structure:** Sticky glass navigation with transparent PNG brandmark, full-bleed hero with authentic Bangladeshi workforce in Europe, continuous CSS partner agency logo ticker, 4-pillar B2B industrial service matrix, YouTube-style candidate video carousel, 3 quantitative client testimonials, and a dedicated in-repo article engine.
2. **Color Palette Discipline:** 60% Pure White canvas, 30% Egyptian Blue (`#03203D`) structural elements, and 10% Scarlet Red (`#EB2F33`) primary call-to-action accents.
3. **Static Markdown Article Engine:** In-repo structured content model (`src/data/articles.ts`) powering `/blog` and `/blog/:slug` routes with instant search, category filtering, and zero database overhead.
4. **Partner Ecosystem & Testimonials:** Infinite marquee ticker representing European & GCC industrial partners paired with verified executive case studies (Bucharest Metro Lot 2, Katowice Automotive, Milan Pre-Cast).
5. **Preserved Sovereign Invariants:** Dhanmondi HQ trade testing bays, YouTube-style candidate video portfolios, and strict prohibition of student consultancy, universities, IELTS, or flight ticketing.

## Analysis

### 1. The Domain-Confusion Contradiction (`egm-inventive-catalyst`, `egm-comprehension`)
* **Conflict:** The 7oroof Optime template was engineered for physical cargo logistics (shipping containers, air freight, ocean vessels). Directly copying layout conventions risks confusing European general contractors into viewing Keystone Overseas as a freight forwarder rather than a licensed human capital recruitment partner.
* **Resolution (TRIZ Principle 25 & 35 - Parameter Changes):** Completely invert freight semantics to institutional workforce equivalents:
  - *Air Freight* $\rightarrow$ *45-Day Consular Mobilization SLA*
  - *Cargo Fleet* $\rightarrow$ *Trade-Tested Candidate Pool (Welders, CNC, Riggers, Heavy Equipment)*
  - *Warehouse Hub* $\rightarrow$ *Dhanmondi HQ Trade Testing Bays (ISO 9606-1 / AWS D1.1)*
  - *Cargo Tracking* $\rightarrow$ *Candidate Dossier & BMET Smart Card Clearance Verification*

### 2. High Media Richness vs. Zero Database Latency (`egm-codebase-details`, `egm-design`)
* **Conflict:** High-definition video portfolios and editorial articles risk bundle bloat and client-side latency on slower mobile connections.
* **Resolution (TRIZ Principle 10 - Prior Action):** Implement a typed static data layer in `src/data/articles.ts`. Articles load dynamically via React router chunking. Video thumbnails use optimized local WebP/JPEG assets, deferring modal iframe mounting until direct user interaction.

### 3. Dynamic Photographic Contrast vs. Brandmark Legibility (`egm-design`)
* **Conflict:** The official transparent PNG logo (`/logo no background.png`) features dark Egyptian Blue lettering ("Keystone") and Scarlet Red accents, which risk blending into dark or high-contrast background photography in a transparent sticky header.
* **Resolution (TRIZ Principle 15 - Dynamism):** Implement an adaptive dual-state header. When parked over the hero, the logo is housed inside a frosted ambient glass micro-container (`bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/40 shadow-xs`). Upon scrolling, the navbar transitions cleanly to a solid white background (`bg-white/95 border-b border-slate-200`).

## Goals vs. Non-Goals

### In-Scope Goals
* **Optime Layout Orchestration:**
  1. Sticky Glass Header with transparent PNG brandmark and Scarlet Red Demand Order CTA.
  2. Full-bleed Hero Section featuring authentic Bangladeshi technicians on European projects.
  3. Infinite Hardware-Accelerated CSS Partner Agency Logo Marquee.
  4. 4-Pillar Industrial Sectors Matrix.
  5. YouTube-Style Trade-Tested Candidate Video Carousel.
  6. 3 Quantitative B2B Partner Testimonials with deployment metrics.
  7. In-Repo Article Grid (`/blog`) and Single Article Reader (`/blog/:slug`).
  8. Demand Order & Corridor Dispatch Modal.
* **Seeded Articles:**
  1. *2025/2026 European Quota & IGI Work Permit Fast-Track Guide*
  2. *Inside Dhanmondi Bay 03: ISO 9606-1 Radiographic X-Ray Testing Standards*
  3. *The Zero-Fee Employer-Pays Standard: Why European General Contractors Choose Direct Sovereign Channels*
* **Rigorous Color Ratio:** 60% White / 30% Egyptian Blue (`#03203D`) / 10% Scarlet Red (`#EB2F33`).

### Out-of-Scope Non-Goals
* **No Freight Logistics Forms:** Zero cargo booking, air waybills, or shipping container tracking.
* **Absolute Deletion of Student/Travel Content:** Zero student visas, university admissions, IELTS training, or air tickets.
* **No Monolithic CMS Backend:** No WordPress, PHP, or external database hosting dependencies.

## Alternatives Weighed

* **Migrating to WordPress (Optime PHP Theme):** Rejected. High maintenance overhead, slow load times, PHP vulnerabilities, and destruction of existing React route isolation and verified adversarial checks.
* **External Blog (Medium/Substack):** Rejected. Forfeits organic SEO domain authority and prevents embedded B2B conversion funnels.
* **Headless CMS (Supabase):** Weighed and deferred by author. Static in-repo markdown achieves zero runtime cost, instantaneous delivery, and zero database credentials to manage.

## Key Decisions & Staging for Next Steps

### Execution Roadmap
1. **Phase 1: In-Repo Article Architecture**
   - Create `src/data/articles.ts` with 3 seeded institutional guides.
   - Build `src/pages/Blog.tsx` and `src/pages/BlogPost.tsx`.
   - Wire `/blog` and `/blog/:slug` in `src/App.tsx`.
2. **Phase 2: Partner Agency Marquee Component**
   - Build `src/components/PartnerLogoTicker.tsx` with pure CSS infinite marquee.
   - Insert immediately beneath the Hero section to maximize instant institutional authority.
3. **Phase 3: B2B Quantitative Testimonials Component**
   - Build `src/components/PartnerTestimonials.tsx` featuring the 3 quantitative European case studies.
4. **Phase 4: Sticky Glass PNG Logo Header**
   - Update `src/components/Navbar.tsx` to mount `/logo no background.png` with frosted glass pill over hero and solid white on scroll.
   - Add "Articles & Intelligence" link to navigation.
5. **Phase 5: Homepage Orchestration (`src/pages/Home.tsx`)**
   - Reorder layout: Sticky Glass Header $\rightarrow$ Hero with Floating Dossier $\rightarrow$ Partner Marquee $\rightarrow$ Telemetry Strip $\rightarrow$ 4-Pillar Sector Matrix $\rightarrow$ Candidate Video Carousel $\rightarrow$ 3 B2B Client Testimonials $\rightarrow$ Articles Hub $\rightarrow$ Dhanmondi HQ Testing Bays $\rightarrow$ Executive Action Gateway $\rightarrow$ Footer.
6. **Phase 6: Quality Assurance & Build Verification**
   - Run `npm run build` and adversarial auditor to guarantee zero regressions and 100% compliance.
