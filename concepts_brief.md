# Worker-Side Candidate Portal & Trade Testing Scheduler (/candidate)

* **Author:** Hasibul Munim
* **Date:** 2026-11-24
* **Status:** Ideation & Multi-Lens Architectural Brief
* **Route Target:** `/candidate` (Standalone Mobile-First Surface)

---

## 1. Executive Summary

A dedicated, isolated, mobile-first intake and milestone tracking portal tailored specifically for Bangladeshi skilled tradespeople (6G/3G welders, CNC machinists, heavy machinery operators, industrial electricians, logistics specialists). 

The portal solves three critical operational challenges:
1. **Clean Structural Decoupling:** Complete separation of candidate intake from the high-authority B2B foreign employer portal (`keystoneoverseasbd.com`).
2. **Dhanmondi Bay Scheduling:** Self-service trade test slot booking at Keystone's physical screening facility in Sobhanbag, Dhanmondi.
3. **Absolute Zero-Monetary Policy:** Strict, total exclusion of all fee, payment, free-service, or employer-paid references. The entire experience is framed exclusively around **Technical Skill Certification and Practical Bay Evaluation**.

---

## 2. Multi-Lens Swarm Evaluation Matrix

| Specialized Lens | Reviewer Focus | Key Synthesis & Resolved Contradictions |
| :--- | :--- | :--- |
| **UX & Ergonomics** (`egm-design`) | Mobile-first ergonomics, low literacy, 360px viewport | Large touch targets (52px+), paired Bengali/English trade nomenclature, client-side camera photo downscaling, bottom action sheet flow. |
| **Codebase Details** (`egm-codebase-details`) | React 19, Tailwind v4, route uncoupling | Purge lines 116, 247, 254, 353 in `WorkerPortal.tsx`. Create `src/pages/CandidatePortal/` and conditional layout decoupling in `src/App.tsx`. |
| **Strategic Systems** (`egm-zoom-out`) | B2B brand protection, search indexing, SMS toll-fraud | Inject `noindex, nofollow` SEO header. Prevent SMS pumping via BD mobile prefix constraints (+8801) and WhatsApp-first OTP verification. |
| **Cognitive Friction** (`egm-comprehension`) | Zero fee policy vs. candidate trust, clear milestones | Replace fee/free terminology with "Official Technical Evaluation & Certification". 5 clear linear milestone badges avoiding bureaucratic jargon. |
| **Implementation Readiness** (`egm-implementation-readiness`) | Dhanmondi bay capacity, MVP phase scope | Stage bay capacity: max 6 slots/day/trade. Phase 1 provides client-side validation and printable bay entry pass; Phase 2 connects CRM. |
| **Structural Seams** (`egm-structural`) | Route hierarchy, isolated shell, typed data models | Separate layout: `/candidate` unmounts B2B `Navbar`, `Footer`, and `BottomTabBar`. Clean TypeScript schemas for registrations and bay slots. |
| **Inventive Catalyst** (`egm-inventive-catalyst`) | TRIZ contradictions, middleman exploitation | Encrypted QR-coded Digital Bay Entry Pass with photo watermark neutralizes unauthorized sub-agents without mentioning monetary fees. |

---

## 3. Structural Isolation & Architectural Seams

```
+--------------------------------------------------------------------------+
|                  Keystone Overseas Domain Boundary                       |
|                                                                          |
|   B2B Corporate Platform (Desktop / Mobile)                              |
|   Path: / , /romania, /poland, /worker-portal (Video Dossiers)           |
|   Layout: Standard Liquid-Glass Navbar + Compliance Strip + B2B Footer   |
|   Audience: European & GCC Procurement Directors                         |
+--------------------------------------------------------------------------+
                                    ||
                       [Strict Route Boundary Seam]
                                    ||
+--------------------------------------------------------------------------+
|   Candidate Intake & Tracking Corridor (Mobile-First Standalone)         |
|   Path: /candidate (Sub-routes: /candidate/schedule, /candidate/status)  |
|   Layout: CandidateLayout (Minimal Top Bar, Lang Switcher, Sticky CTA)  |
|   SEO Directive: <meta name="robots" content="noindex, nofollow" />      |
|   Audience: Skilled Bangladeshi Tradespeople                             |
+--------------------------------------------------------------------------+
```

### Architectural Rules
1. **Isolated Layout Shell (`CandidateLayout.tsx`):**
   * Suppresses `Navbar.tsx`, `BottomTabBar.tsx`, `ComplianceStrip.tsx`, and `Footer.tsx`.
   * Displays an uncluttered mobile header: Keystone Overseas emblem, bilingual switch (`বাং` / `EN`), and a direct phone link to the Dhanmondi testing bay help desk.
2. **Decontamination of `WorkerPortal.tsx`:**
   * `WorkerPortal.tsx` remains strictly a B2B employer tool for reviewing YouTube-style video portfolios and submitting demand orders.
   * Section 3 (Self-Service Registration and Passport Status Check) will be removed from `WorkerPortal.tsx` and moved entirely to `/candidate`.

---

## 4. Absolute Zero-Monetary Policy Enforcement

### The Directive
Zero mention of money, fees, charges, costs, deposits, free services, or employer funding anywhere across:
* Portal UI text, banners, badges, and place-holders.
* Terms of service, disclaimer modals, and help texts.
* Outbound SMS / WhatsApp OTP and confirmation messages.

### Terminology Transformation Guide

| Prohibited Concepts | Replacement Technical Framing |
| :--- | :--- |
| ❌ "100% Free Candidate Intake" | ✅ "অফিসিয়াল টেকনিক্যাল টেস্ট ও বায়োমেট্রিক রেজিস্ট্রেশন" (Official Technical Testing & Biometric Registration) |
| ❌ "Zero File Charges / No Money Required" | ✅ "সরাসরি প্রাতিষ্ঠানিক মূল্যায়ন — মধ্যস্বত্বভোগী ছাড়া" (Direct Institutional Evaluation — Direct Corridor) |
| ❌ "All expenses funded by employers" | ✅ "আন্তর্জাতিক মান অনুযায়ী দক্ষতা যাচাই ও সরকারি অনুমোদন" (Technical Skill Verification & BMET Approval) |
| ❌ "Register for Free Trade Test" | ✅ "ধানমন্ডি সেন্টারে প্র্যাকটিক্যাল টেস্টের সময় নির্ধারণ করুন" (Schedule Practical Trade Assessment at Dhanmondi HQ) |

---

## 5. Mobile-First UX & Workflow Specification

### User Flow: 3-Step Intake & Bay Scheduling

```mermaid
flowchart TD
    Start["Worker Lands on /candidate"] --> Auth["Step 1: Phone / WhatsApp Verification\n(6-Digit Fast OTP)"]
    Auth --> TradeDetails["Step 2: Trade & Qualification Selection\n(Large Visual Icon Tiles + Exp Slider)"]
    TradeDetails --> PhotoDoc["Step 2b: Document Photo Capture\n(NID / Passport / Prior Training Certificate)"]
    PhotoDoc --> BaySchedule["Step 3: Dhanmondi Bay Slot Picker\n(Select Date & Shift: Morning / Afternoon)"]
    BaySchedule --> Pass["Step 4: Digital Bay Entry Pass Generated\n(Encrypted QR Code + SMS Confirmation)"]
```

### Key UX Specifications
1. **Touch Targets:** Minimum 52px height for all buttons, inputs, and selection chips.
2. **Bilingual Trade Selectors:**
   * 6G Pipe Welder (TIG/MIG/SMAW) — `৬জি পাইপ ওয়েল্ডার (টিআইজি / এমআইজি)`
   * 3G Structural Welder — `৩জি স্ট্রাকচারাল ওয়েল্ডার`
   * CNC Machinist & Lathe Tech — `সিএনসি টার্নিং ও মিলিং অপারেটর`
   * Heavy Crane Operator (Tower/Crawler) — `টাওয়ার ক্রেন ও ভারী যন্ত্রপাতি অপারেটর`
   * Forklift & Reach Truck Operator — `ফর্কলিফ্ট ও ওয়্যারহাউজ ড্রাইভ`
   * Industrial MEP & Electrician — `ইন্ডাস্ট্রিয়াল ইলেকট্রিশিয়ান`
   * Formwork Carpenter & Rebar Binder — `শাটারিং কার্পেন্টার ও রড মিস্ত্রি`
3. **Camera Friction Reduction:** Direct mobile camera launch with client-side canvas downscaling (max 1200px, WebP/JPEG, <600KB) to prevent network timeout on 3G/4G connections.

---

## 6. Dhanmondi Trade-Testing Bay Scheduling Engine

### Facility Layout & Daily Quotas
* **Location:** 4th Floor & Ground Bays, House 5/4, Sobhanbag, Road No. 16, Dhanmondi, Dhaka 1207.
* **Testing Capacities:**
  * Bay 01 & 02 (SMAW, TIG, MIG Welding Stations): Max 8 candidates / day.
  * Bay 03 (CNC & Precision Machine Lathe): Max 4 candidates / day.
  * Bay 04 (MEP, Electrical Rig & Pipeline Pressure): Max 6 candidates / day.
  * Bay 05 (Heavy Machinery Simulation & Rigging): Max 6 candidates / day.

### Digital Bay Entry Pass (Anti-Middleman Shield)
To prevent unauthorized brokers from selling appointments, every confirmed slot generates a **Digital Bay Entry Pass**:
* Candidate Full Name & Verified Phone Number.
* Target Trade & Assigned Bay Number.
* Scheduled Date and Arrival Window (Morning: 09:30 AM | Afternoon: 02:00 PM).
* Dynamic QR Code holding a signed JWT token valid exclusively for Dhanmondi gate check-in.
* Prominent Security Notice: *"This pass is strictly personal and non-transferable. Entrance requires the candidate's original NID card and physical SMS verification."*

---

## 7. Application Status & Milestone Tracking Engine

A dedicated tab on `/candidate` (`/candidate?tab=status` or integrated toggle):
* Search identifier: Registered Mobile Phone Number or Passport/NID Number.
* Security safeguard: Phone OTP verification required before displaying sensitive personal milestone details.

### Standard 5-Stage Milestone Lifecycle

| Stage | Title (Bangla) | Title (English) | Description |
| :---: | :--- | :--- | :--- |
| **01** | আবেদন ও তথ্য যাচাই | Application Received | Bio-data logged; technical screening initiated. |
| **02** | ধানমন্ডি ট্রেড টেস্ট নির্ধারণ | Bay Assessment Scheduled | Candidate assigned to specific Dhanmondi bay & date. |
| **03** | টেকনিক্যাল টেস্ট সার্টিফাইড | Trade Score Certified | Grade A/B achieved; video portfolio verified for foreign quota. |
| **04** | ওয়ার্ক পারমিট ও ভিসা প্রক্রিয়া | Consular Filing | Permit granted by host ministry (e.g., Romania IGI, Poland Type A). |
| **05** | বিএমইটি স্মার্ট কার্ড ও ক্লিয়ারেন্স | BMET Smart Card Issued | Biometric clearance completed; deployment readiness finalized. |

---

## 8. Inventive Contradictions (TRIZ Pattern Resolutions)

* **Contradiction 1: Zero Fee Disclosure vs. Protection Against Predatory Dalals**
  * *Resolution:* Use asymmetric verification. Instead of debating fees, generate the formal Digital Bay Entry Pass with strict physical NID matching at Sobhanbag gate. Unauthorized middlemen cannot claim fees for a process that strictly requires biometric in-person admission.
* **Contradiction 2: Low Digital Literacy vs. Need for Rigorous Technical Dossier**
  * *Resolution:* Visual multi-tier intake. Candidates tap pictorial trade tiles; optional WhatsApp bot handshake allows candidates to submit voice notes or trade photos directly to Keystone’s Dhanmondi assessment desk.
* **Contradiction 3: High Walk-In Demand vs. Limited Physical Bay Capacity**
  * *Resolution:* Dynamic quota pacing. The scheduler only opens dates up to 14 days in advance, throttled by active European corridor quotas.

---

## 9. Implementation Roadmap & Staging

### Phase 1: Frontend MVP (Immediate Target)
1. **Route Addition in `src/App.tsx`:** Route `/candidate` and `/candidate/status`.
2. **Component Architecture:**
   * `src/layouts/CandidateLayout.tsx`: Standalone app shell (no B2B header/footer).
   * `src/pages/CandidatePortal/CandidatePortal.tsx`: Tabbed view for Registration, Bay Booking, and Status Tracking.
   * `src/pages/CandidatePortal/BayScheduler.tsx`: Interactive bay slot selection.
   * `src/pages/CandidatePortal/DigitalPassModal.tsx`: Visual Bay Entry Pass.
3. **Decontaminate `WorkerPortal.tsx`:** Purge candidate registration and fee-related claims from lines 116, 247, 254, and 353.

### Phase 2: Backend Integration & Automated Verification
1. Integration with Greenweb SMS Gateway / WhatsApp Cloud API for 6-digit OTP delivery.
2. Supabase table models for `candidate_intake`, `bay_slots`, and `candidate_milestones`.
3. Dhanmondi Evaluator Tablet UI for recording welding radiographic test scores and grading Grade A candidates into the B2B video vault.