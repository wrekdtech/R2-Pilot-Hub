# R2 Ready Alpha Recruitment Hub — Prototype Documentation

**Status:** Design Validation Artifact — Non-Functional Prototype  
**Date:** May 25, 2026  
**Prepared by:** Claude (Cowork mode)  
**Governed by:** M3/M4 Acceptance Criteria

---

## Overview

This prototype demonstrates the structural design and user experience of the R2 Ready Alpha Tester Recruitment Hub. It is a **non-functional HTML/CSS/JavaScript mockup** created for design validation, stakeholder review, and usability evaluation. No backend integration exists—all data is simulated.

The hub supports three core objectives:
1. **Attract and screen** qualified alpha testers from compliance, consulting, and certification backgrounds
2. **Onboard and assign** testers to appropriate role tiers and testing groups
3. **Sustain** their participation through structured feedback collection and administrative coordination

---

## File Structure

```
alpha-hub-prototype/
├── index.html                    # Public landing page with program overview
├── intake-form.html              # 3-phase application form (Identity & Organization, Experience & Capability, Focus & Agreement)
├── admin-screening.html          # Admin portal with 4-column pipeline screening view
├── feedback-form.html            # Structured tester feedback collection form
├── tester-packet-sample.html     # Example tester packet for Tier 2 Facility Administrator
├── styles.css                    # Design system and global styles
├── app.js                        # Shared JavaScript utilities
└── README.md                     # This file
```

---

## Design System

### Visual Aesthetic
**Modern SaaS with Professional Trust**

- **Typography:** Outfit (display headings) + Inter (body text)
- **Color Palette:** Warm professional blues with accessible accent colors
  - Primary: `#2563eb` (trust, professionalism)
  - Secondary: `#0891b2` (balance, clarity)
  - Success: `#059669`, Warning: `#f59e0b`, Danger: `#dc2626`
  - Parked: `#6366f1` (deferred applicants)
  - Neutral grays for hierarchy and structure

### Key Design Decisions

1. **3-Phase Intake Form** — Reduces cognitive load by grouping 9 field categories into logical sections with progress indicators
2. **Pipeline View** — 4 vertical columns (Intake → Qualification → Onboarding → Active/Terminal) with separate "Parked" area for deferred applicants
3. **Color-Coded Statuses** — Visual consistency across pipeline, badges, and alerts
4. **Accessible Forms** — Clear labels, help text, validation states, and keyboard navigation support
5. **Responsive Grid Layouts** — Adapts from desktop to mobile without losing functionality

---

## Page-by-Page Breakdown

### 1. Landing Page (`index.html`)

**Purpose:** Public-facing entry point explaining the alpha program, participation requirements, and tester groups.

**Key Sections:**
- Hero section with program overview
- Purpose statement (what the testing accomplishes)
- Participation description (what testers will do)
- Critical boundaries notice (what participation does NOT represent)
- Who should apply (ideal candidate profiles)
- Tester groups overview (5 groups mapped to testing tracks)
- Application process (4-step flow)

**Design Notes:**
- Gradient hero treatment establishes visual hierarchy
- Boundary notice uses warning-level alert to ensure visibility
- Group cards use distinct border colors for differentiation
- Progressive disclosure keeps content scannable

---

### 2. Intake Form (`intake-form.html`)

**Purpose:** Structured application capturing professional context, domain expertise, and testing preferences.

**3-Phase Structure:**

**Phase 1: Identity & Organization**
- Name, email, phone, job title
- Organization type (facility operator, consultant, certifying body, program observer)
- Conditional fields:
  - Facility profile (count, certification status, geographic scope) — shown only for facility operators
  - Consultant profile (client count, services provided) — shown only for consultants

**Phase 2: Experience & Capability**
- R2/e-Stewards familiarity level
- Compliance & regulatory background (multi-select)
- Years of experience
- Technical comfort level
- Time availability during alpha cycle
- Data generation capability

**Phase 3: Focus & Agreement**
- Preferred testing focus areas (max 3 selections)
- Tester tier self-selection (Tier 1–5)
- Confidentiality & participation agreement acknowledgment
- Optional comments

**Interactive Features:**
- Progress indicator shows current phase and completed phases
- Conditional field visibility based on organization type selection
- Focus area checkbox limited to 3 selections (enforced via JavaScript)
- Form validation with inline error states
- Confirmation modal on submission with generated application ID

**Design Notes:**
- Phase transitions use smooth animations and scroll-to-top behavior
- Help text explains ambiguous fields without cluttering the form
- Required field indicators (`*`) consistently applied
- Agreement section highlighted with primary-colored background for emphasis

---

### 3. Admin Screening Portal (`admin-screening.html`)

**Purpose:** Administrative interface for managing applicant pipeline, status transitions, and reporting.

**Tab Structure:**
1. **Screening Pipeline** (primary view)
2. **Reports & Analytics** (register, assignment matrix, workflow coverage)
3. **Feedback Management** (placeholder linking to feedback form)

**Pipeline View Components:**

**Summary Stats Dashboard:**
- Total Applications: 24
- Qualified: 8
- Provisioned: 4
- Active Testers: 3

**Parked Area (Separate from Pipeline):**
- Displays applicants in "Deferred" status
- Admin can change status via dropdown (move to Under Review, Gate 1 Passed, or Removed)
- Visually distinct with gradient background and dashed border

**4-Column Pipeline Board:**

1. **Intake Column** (5 applicants)
   - Received status (2)
   - Under Review status (3)

2. **Qualification Column** (6 applicants)
   - Gate 1 — Passed (2)
   - Gate 2 — Qualified (2)
   - Gate 2 — Reassigned (2, showing tier mismatch resolution)

3. **Onboarding Column** (4 applicants)
   - Onboarding — NDA pending (1)
   - Onboarding — Provisioning in progress (1)
   - Provisioned — Account ready (2)

4. **Active/Terminal Column** (6 applicants)
   - Active — Testing in progress (3, with feedback counts)
   - Completed — All tasks done (2, success green badges)
   - Removed — Withdrawn (1, neutral gray badge with status-change dropdown)

**Applicant Cards:**
- Name, applied date, organization type
- Current status badge (color-coded)
- Self-selected vs. assigned tier notation
- Conditional status-change controls for Parked and Removed applicants

**Reports View:**
- Alpha Tester Register (sample table with 4 entries)
- Tester Assignment Matrix (breakdown by tier: T1=2, T2=5, T3=3, T4=2, T5=2)
- Workflow Coverage Report (progress bars showing tester distribution across workflow areas)

**Interactive Features:**
- Tab switching between views
- Applicant card click opens detail modal (simulated)
- Status-change dropdowns for Parked and Removed applicants
- Export to CSV button (simulated)

**Design Notes:**
- Pipeline uses neutral gray background for columns to create visual containers
- Parked area uses indigo/purple gradient to distinguish from main pipeline
- Color-coding convention: Primary (active states), Success (completed), Warning (reassigned/active testing), Neutral (removed), Parked (deferred)
- Responsive grid collapses from 4 columns → 2 columns → 1 column on smaller screens

---

### 4. Feedback Form (`feedback-form.html`)

**Purpose:** Structured issue reporting form for alpha testers to submit defects, usability concerns, and observations.

**Form Fields:**

**Tester Context:**
- Name, email
- Assigned role tier (Tier 1–5 dropdown)
- Tester group (5 group dropdown)

**Issue Details:**
- Issue summary/title (one-line description)
- Workflow area (12 options + Other):
  1. Facility Management
  2. Assessment Workflows
  3. Evidence Management
  4. Findings & Recommendations
  5. CAPA Workflows
  6. Dashboard & Analytics
  7. Export & Snapshots
  8. Audit Logs
  9. Access & Permissions
  10. Navigation & UI
  11. Performance
  12. Other

**Severity Classification:**
- **Blocker** — Prevents testing, crashes, data loss
- **Major** — Significant functional defect, workaround exists but non-obvious
- **Minor** — Functional issue with minimal impact, cosmetic bugs
- **UX Observation** — Usability concern, not a defect

**Reproduction & Context:**
- Steps to reproduce (numbered list expected)
- Expected behavior (what should happen)
- Actual behavior (what actually happened)
- Additional context (browser, screen size, error messages)
- Screenshot/evidence upload (simulated file input)

**Admin Triage Section (visible in prototype for demonstration):**
- Triage classification (pending, confirmed defect, expected behavior, UX issue, enhancement, needs dev input, duplicate)
- Triage notes
- Assigned to (dev team, product/UX, hub admin)

**Interactive Features:**
- Severity radio buttons with inline definitions
- File upload simulation
- Form validation
- Confirmation modal with generated feedback ID and triage status

**Design Notes:**
- Severity options use left border color-coding (red/orange/blue/gray)
- Guidelines alert at top distinguishes defects from expected permission behavior
- Triage section has locked icon and note that it's admin-only (shown for prototype demo)
- Confirmation modal provides next-steps guidance

---

### 5. Tester Packet Sample (`tester-packet-sample.html`)

**Purpose:** Example of personalized onboarding materials issued to qualified testers.

**Packet Structure:**

**Header Block:**
- Packet ID: `PKT-T2-FAC-AC-W1-003`
- Role tier: Tier 2 — Facility Administrator / Compliance Lead
- Tester group: Facility — Active Certified
- Wave: Wave 1
- Tester name: Rachel Martinez
- Issue date: May 25, 2026

**Sections:**

1. **Welcome Message** — Role assignment confirmation and testing focus summary

2. **Test Account Credentials**
   - Application URL
   - Email and temporary password
   - Assigned tenant (Tenant B)
   - Assigned facilities (2 facilities: Portland and Seattle)
   - RBAC role (`facility_compliance_lead`)
   - Account expiry date

3. **Role-Specific Guidance**
   - ✓ Permissions you have (8 authorized operations)
   - ✗ Operations intentionally blocked (6 restricted operations with rationale)
   - 🔍 What to test (focus areas for this tier)

4. **Assigned Workflow Tasks** (5 tasks)
   - **Task 1:** Scope Change & Assessment Regeneration (High priority)
   - **Task 2:** CAPA Workflow — Full Lifecycle (High priority)
   - **Task 3:** Evidence Upload & Hash Verification (Medium priority)
   - **Task 4:** Export Generation & Prohibited Claims Check (Medium priority)
   - **Task 5:** Permission Boundary Testing (Low priority)

   Each task includes:
   - Objective statement
   - Step-by-step instructions
   - Expected outcome
   - Priority badge

5. **Data Retention & Privacy Notice**
   - Data handling policy (contains placeholder for Blocker 3 resolution)
   - NDA/participation agreement reference

6. **Support & Contact Information**
   - Hub administrator email
   - Response time SLA
   - Link to feedback form

**Design Notes:**
- Gradient header creates packet identity and visual distinction from general hub pages
- Three-column permission layout (allowed / blocked / what to test) uses color-coded backgrounds
- Task cards use border styling and priority badges for hierarchy
- Data retention placeholder explicitly notes blocker dependency
- Warm, professional tone balances technical detail with accessibility

---

## Interactive Behaviors (Simulated)

### Intake Form
- **Phase navigation:** Forward/backward buttons with smooth transitions
- **Conditional fields:** Organization type selection shows/hides facility or consultant profile sections
- **Focus area limit:** Checkbox group enforces max 3 selections
- **Form submission:** Generates mock application ID, displays confirmation modal

### Admin Screening
- **Tab switching:** Shows/hides pipeline, reports, and feedback views
- **Applicant card click:** Alert modal simulating detailed view
- **Status change dropdowns:** Alert confirming status change action (Parked and Removed applicants)
- **Export button:** Alert simulating CSV download

### Feedback Form
- **Severity selection:** Radio buttons with inline definitions
- **File upload:** File input triggers alert confirming upload simulation
- **Form submission:** Generates mock feedback ID, displays confirmation modal with triage status

### Shared Behaviors
- **Smooth scrolling:** Navigation and phase transitions scroll viewport to top
- **Modal close:** Escape key or button click closes modals
- **Responsive breakpoints:** Layout adapts at 1024px and 768px viewports
- **Fade-in animations:** Cards and sections animate on page load with staggered delays

---

## Known Limitations (By Design)

This prototype is intentionally non-functional in the following areas:

1. **No Backend Integration** — All data is hardcoded; no database, API, or authentication
2. **No Actual Provisioning** — Test account credentials are mock examples; no JWT generation
3. **No Real File Upload** — File inputs trigger alerts; no server storage or processing
4. **No Email Notifications** — Confirmation and status-change emails are described but not sent
5. **No Search/Filter** — Admin pipeline does not implement search, sort, or filter controls
6. **No State Persistence** — Refreshing the page resets all form inputs and UI state (except localStorage if used)
7. **No Role-Based Access Control** — All pages are publicly accessible; no login gating
8. **No Analytics Tracking** — No event logging, usage metrics, or error reporting

These limitations are acceptable for a design validation prototype. The purpose is to demonstrate information architecture, workflow structure, and visual design—not to provide working software.

---

## Browser Compatibility

Tested and optimized for:
- **Chrome/Edge:** 90+
- **Firefox:** 88+
- **Safari:** 14+

Uses modern CSS features:
- CSS Grid and Flexbox
- CSS Variables (custom properties)
- Border-radius, box-shadow, gradients
- Responsive media queries

JavaScript is minimal and ES6-compliant (no transpilation required).

---

## Usage Instructions

### Local Testing
1. Extract all files to a directory
2. Open `index.html` in a web browser
3. Navigate between pages using the header navigation or form CTAs
4. No server required—runs entirely client-side

### Stakeholder Review
- **Landing Page:** Start here to understand program overview and tester groups
- **Intake Form:** Click "Apply Now" to experience the 3-phase application flow
- **Admin Screening:** Access via header nav to see pipeline management interface
- **Feedback Form:** Access via header nav or links in tester packet
- **Tester Packet:** Direct access via URL to see example onboarding materials

### Design Validation Focus Areas
1. **Information Hierarchy:** Is critical information findable and scannable?
2. **Form Usability:** Is the 3-phase intake flow intuitive? Are field labels clear?
3. **Pipeline Clarity:** Does the 4-column + Parked layout communicate applicant status effectively?
4. **Workflow Coverage:** Do the 5 tester packet tasks align with M3 acceptance criteria?
5. **Visual Consistency:** Is the design system cohesive across pages?

---

## Future Development Considerations

When transitioning from prototype to production implementation:

1. **Backend Requirements:**
   - PostgreSQL database for applicant records, tester assignments, feedback submissions
   - Authentication system (likely integrated with R2 Ready's existing Supabase auth)
   - File storage for evidence uploads (Supabase Storage or S3-compatible)
   - Email service for notifications (SendGrid, AWS SES, or similar)

2. **Security Considerations:**
   - CSRF protection on all forms
   - Rate limiting on application submissions
   - File upload validation (type, size, malware scanning)
   - Admin authentication and RBAC for screening interface
   - Audit logging for all status changes and provisioning actions

3. **Integration Points:**
   - Provisioning handoff must integrate with R2 Ready's tenant/user creation workflow
   - Feedback triage should route confirmed defects to development team's issue tracker (GitHub Issues, Jira, etc.)
   - Reporting should pull live data from database rather than hardcoded examples

4. **Missing Functionality to Implement:**
   - Search, filter, and sort controls in admin pipeline
   - Detailed applicant view modal with full application responses
   - Bulk status change actions (e.g., approve multiple applicants at once)
   - Automated email triggers on status transitions
   - Export generation for reports (CSV, PDF)
   - Feedback attachment storage and retrieval
   - Tester packet PDF generation for download/printing

5. **Accessibility Enhancements:**
   - ARIA labels for all interactive elements
   - Keyboard navigation testing and refinement
   - Screen reader compatibility validation
   - Color contrast verification (WCAG AA compliance)
   - Focus management in modals and multi-step forms

---

## Design Rationale

### Why 3 Phases for Intake?
A single long form creates cognitive overload and increases abandonment. Grouping fields into phases provides clear mental models (who you are → what you know → what you want) and allows progress tracking. Research shows multi-step forms with progress indicators improve completion rates for forms >10 fields.

### Why Pipeline View Instead of Table?
Tables are efficient for data scanning but poor for communicating workflow state. A pipeline view visually encodes the applicant journey from submission to active testing, making status at a glance intuitive. The separate "Parked" area prevents deferred applicants from cluttering the main flow while keeping them visible and actionable.

### Why 12 Workflow Areas for Feedback?
The 12 areas map directly to the user-facing features testers interact with, not the underlying M3 acceptance criteria. This ensures testers categorize feedback based on what they were doing (uploading evidence, creating a CAPA) rather than technical implementation details (applicability engine, deterministic readiness scoring) they may not understand.

### Why Separate Tester Packets?
Generic onboarding materials create role confusion and missed testing coverage. Role-specific packets ensure each tester receives tailored guidance (what you can do, what's intentionally blocked, which workflows to validate) that aligns with their assigned RBAC tier. This reduces false defect reports and improves feedback quality.

---

## Governing Documentation References

This prototype implements requirements from:
- **Alpha_Tester_Recruitment_Hub_Analysis.md** — Section 4 (Intended Hub Functions), Section 6 (Workflow Coverage Map)
- **Alpha_Hub_Blocker_Resolution_and_Phased_Plan.md** — Section 2 (Blocker Analysis), Section 3 (Phased Implementation Plan)
- **R2 Ready Alpha Recruitment Hub — Final Combined Specification** (referenced in both documents)

Key mappings:
- Intake form implements 9 field categories from Table 7
- Admin screening implements 11 statuses from Table 8
- Feedback form implements workflow areas from Table 11 and severity definitions from Table 13
- Tester packet implements provisioning handoff fields from Table 9

---

## Contact & Feedback

**Prototype Status:** Design Validation Artifact — No Development Authorized  
**Questions or Revisions:** Contact the architect or project owner  
**Next Steps:** Architect approval required before transitioning to backend development

---

*Prototype created: May 25, 2026*  
*Author: Claude (Cowork mode)*  
*Governed by: M3 Directives And Deliverables R2 Ready + Signed ADDENDUM_B_Final_Revision_M3_M4_Acceptance_Criteria*
