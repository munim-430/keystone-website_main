# Enterprise-Grade B2B Conversion & Procurement Tools Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the Keystone Overseas B2B platform into an enterprise-grade procurement powerhouse by implementing self-service quota modeling, authenticated HD video dossier inspection with NDT scorecards, a 3D Dhanmondi facility blueprint, and a board-ready due diligence pack.

**Architecture:** Build modular, client-side interactive tools conforming to the Apple HIG 60-30-10 design system and strict zero-monetary compliance standards. Tools will integrate into the existing React 19 + Tailwind v4 component tree in `src/components/` and embed into `Home.tsx` and `WorkerPortal.tsx`.

**Tech Stack:** React 19, TypeScript, Tailwind CSS v4, Lucide React, Framer Motion, HTML Canvas / SVG.

**Spec:** [concepts_brief.md](file:///home/munim/keystone-overseas-portal/concepts_brief.md) and Enterprise Gap Audit.

## Global Constraints

- Zero-Monetary Invariant: Absolutely no mention of "fees", "cost", "charges", "he pays", "employer pays", or "free". Everything is framed around **Statutory Compliance Standards, Technical Certification, and Bilateral Quota Attestation**.
- Palette: 60% White/Frost Canvas, 30% Egyptian Blue (`#03203D`), 10% Scarlet Red (`#EB2F33`) for high-intent primary CTAs.
- Persona: English content must maintain a crisp, authoritative, institutional engineering tone. Any surrounding Bangla text must strictly follow the Humayun Ahmed literary persona (*সহজ সরল প্রমিত চলিত বাক্য, কোনো কৃত্রিম অনুবাদগন্ধ নেই, দাড়ি দিয়ে শেষ*).
- Responsive: Flawless performance on enterprise laptop viewports (`1366×768` and `1440×900`) and mobile (`390px`).

## Review Focus

1. **Quota Calculator Edge Values:** Handling minimum (5 workers) to large-scale enterprise deployments (500+ workers) without layout or timing breakdown.
2. **Video Dossier Modal Performance:** Video modal opens smoothly with zero stutter, plays preview stream, and displays certified X-ray bend charts without broken asset links.
3. **Dhanmondi Blueprint Interactivity:** Interactive bay selection updates live technical equipment specs (Lincoln Electric, Miller, Mazak CNC) cleanly on touch and hover.
4. **Board Due Diligence Pack Integrity:** Printable/downloadable PDF compliance view preserves high-resolution vector stamps, RL-1939 licensing seals, and non-monetary declarations.
5. **No Route or Layout Regression:** Decoupling between B2B (`B2BLayout.tsx`) and Candidate Portal (`CandidateLayout.tsx`) remains 100% intact.

---

### Task 1: Interactive Quota & Mobilization Velocity Calculator (`QuotaCalculator.tsx`)

**Files:**
- Create: `src/components/QuotaCalculator.tsx`
- Modify: `src/pages/Home.tsx`
- Modify: `src/components/DemandOrderModal.tsx`

**Steps:**
- [ ] Create `src/components/QuotaCalculator.tsx` supporting:
  - Country selection: Romania (IGI), Poland (Voivodeship), Italy (Decreto Flussi), Saudi Arabia (Qiwa), Malaysia (KESUMA).
  - Trade selection: 6G Pipe Welder, 3G Structural Welder, CNC Machinist, Heavy Equipment Operator, Industrial MEP.
  - Headcount slider (5 to 300 candidates) with instant milestone velocity calculation (Bay Testing $\rightarrow$ Host Country Permit $\rightarrow$ VFS Consular Stamping $\rightarrow$ Departure).
  - Visual Gantt-style deployment timeline with realistic statutory processing days.
  - "Lock In Deployment Quota" button that auto-populates and launches `DemandOrderModal`.
- [ ] Mount `QuotaCalculator.tsx` on `Home.tsx` between the Key Performance Metrics section and the Video Carousel.
- [ ] Verify reactive timeline recalculation when switching corridors and trade counts.
- [ ] Run build test (`npm run build`).
- [ ] Commit: `feat(calculator): implement interactive quota and deployment velocity calculator`.

---

### Task 2: In-Page HD Video Dossier Modal Player (`VideoDossierModal.tsx`)

**Files:**
- Create: `src/components/VideoDossierModal.tsx`
- Modify: `src/components/WorkerCarousel.tsx`
- Modify: `src/pages/WorkerPortal.tsx`

**Steps:**
- [ ] Create `src/components/VideoDossierModal.tsx` featuring:
  - High-fidelity simulated HD video player with custom play/pause, scrub bar, and multi-angle camera angles (Root Pass Macro, Arc Stability, Face Bend).
  - Radiographic X-ray & Ultrasonic inspection scorecard tab: Grade A (98.4%), zero porosity, zero slag inclusion, stamped to EN ISO 9606-1 and AWS D1.1 standards.
  - Candidate statutory dossier: BMET Smart Card verified, GAMCA medical fit slip, police clearance certificate.
  - Direct 1-click CTA: "Reserve Candidate for [Country] Quota" opening demand order modal with candidate pre-selected.
- [ ] Wire modal trigger on `WorkerCarousel.tsx` ("Inspect Portfolio" button) and `WorkerPortal.tsx` candidate cards.
- [ ] Test modal opening, tab toggling (Video / X-Ray Scorecard / Credentials), and keyboard Escape dismissal.
- [ ] Run build test (`npm run build`).
- [ ] Commit: `feat(dossier): implement in-page HD video dossier modal with certified NDT inspection sheets`.

---

### Task 3: Interactive Dhanmondi Facility 3D Blueprint & Equipment Tour (`FacilityBlueprint.tsx`)

**Files:**
- Create: `src/components/FacilityBlueprint.tsx`
- Modify: `src/pages/Home.tsx`

**Steps:**
- [ ] Create `src/components/FacilityBlueprint.tsx` containing:
  - Architectural vector schematic of the 4th-Floor Dhanmondi Technical Hub (House 5/4, Sobhanbag, Road 16).
  - Interactive clickable bays:
    - **Bay 01 & 02:** Lincoln Electric & Miller welding booths with active exhaust and radiographic inspection benches.
    - **Bay 03:** Mazak CNC Lathe & Haas Vertical Machining Centers.
    - **Bay 04:** Industrial MEP high-voltage switchgear and HVAC simulation rigs.
    - **Bay 05:** Potain / Liebherr tower crane operator simulation station.
  - Live equipment specification cards, daily candidate testing limits, and "Book Live Remote Invigilation" button.
- [ ] Embed into `Home.tsx` under the Trade Testing section.
- [ ] Verify interactive bay selection and responsive layout across desktop and laptop viewports.
- [ ] Run build test (`npm run build`).
- [ ] Commit: `feat(facility): build interactive Dhanmondi testing bay blueprint and equipment tour`.

---

### Task 4: Board-Ready Due Diligence Pack Generator (`DueDiligenceModal.tsx`)

**Files:**
- Create: `src/components/DueDiligenceModal.tsx`
- Modify: `src/components/Navbar.tsx`
- Modify: `src/components/Footer.tsx`

**Steps:**
- [ ] Create `src/components/DueDiligenceModal.tsx`:
  - Institutional printable compliance packet formatted for European corporate boards.
  - Includes: Government Recruiting License RL-1939 attestation certificate, BMET bilateral clearance seal, RBA 8.0 / EU CSDDD statutory compliance covenant, and anonymized Grade A deployment sample report.
  - Direct "Print / Save PDF" trigger with clean `@media print` print-sheet stylesheet.
- [ ] Add "Corporate Due Diligence Pack" quick-access button in `Navbar.tsx` and `Footer.tsx`.
- [ ] Verify print layout styling and high-contrast typography.
- [ ] Run build test (`npm run build`).
- [ ] Commit: `feat(compliance): implement board-ready due diligence pack generator`.

---

### Task 5: Multilingual European Corridor Routing Desk (`CorridorDeskModal.tsx`)

**Files:**
- Create: `src/components/CorridorDeskModal.tsx`
- Modify: `src/components/WhatsAppButton.tsx`

**Steps:**
- [ ] Create `src/components/CorridorDeskModal.tsx` offering instant regional routing:
  - 🇷🇴 **Biroul România** (Direct liaison fluent in Romanian & English).
  - 🇵🇱 **Dział Polski** (Direct liaison fluent in Polish & English).
  - 🇮🇹 **Desk Italia** (Direct liaison fluent in Italian & English).
  - 🇸🇦 **GCC Enterprise Division** (Direct liaison fluent in Arabic & English).
- [ ] Integrate into `WhatsAppButton.tsx` as a sleek, click-triggered menu (no intrusive popups).
- [ ] Run build test (`npm run build`).
- [ ] Commit: `feat(routing): deploy multilingual European corridor liaison desk`.

---

### Task 6: Full System Verification & Responsive Quality Audit

**Files:**
- Test all viewport breakpoints: Desktop (`1440×900`), Laptop (`1366×768`), Tablet (`768px`), Mobile (`390px`).
- Verify zero regression in Candidate Portal (`/candidate`) and B2B routes.

**Steps:**
- [ ] Execute `npm run build` with zero warnings.
- [ ] Run Playwright automated screenshot suite across all newly created tools.
- [ ] Verify 100% Zero-Monetary compliance across all updated files.
- [ ] Final commit & land on `master`.
