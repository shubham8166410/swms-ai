# SWMS AI

AI-powered Safe Work Method Statement generator for Australian tradies. Conversational input → structured SWMS → WHS-compliant PDF → Stripe payment.

**Live flow:** Tradie describes the job in plain English → Claude AI generates a job-specific SWMS with hazard tables and HRCW checklist → preview renders instantly → $7 AUD unlocks the PDF download.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Core User Flow](#core-user-flow)
- [API Reference](#api-reference)
- [Database Schema](#database-schema)
- [SWMS Document Structure](#swms-document-structure)
- [Australian WHS Compliance](#australian-whs-compliance)
- [Local Development](#local-development)
- [Environment Variables](#environment-variables)
- [Running Tests](#running-tests)
- [Deployment](#deployment)
- [Design System](#design-system)
- [Phase 2 Roadmap](#phase-2-roadmap)

---

## Overview

SWMS AI solves a real pain point: Australian tradies are legally required to produce a Safe Work Method Statement before starting any High Risk Construction Work (HRCW), but creating one from scratch is time-consuming and error-prone.

This tool lets a tradie describe their job in plain English, select their state and trade, and get back a fully structured, WHS-compliant SWMS in under 15 seconds — complete with:

- Job-specific work steps and hazard tables
- Control measures following the Hierarchy of Controls
- All 18 HRCW categories assessed against the job
- State-specific WHS legislation references
- Signature rows for worker, supervisor, and site manager
- Professional A4 PDF ready to print and bring to site

No account required. UUID-based access — bookmark the page to re-download anytime.

---

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router) | 16.2.0 |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | v4 |
| AI | Anthropic Claude API | `claude-sonnet-4-6` |
| Payments | Stripe Checkout | stripe v20 |
| Database | PostgreSQL via Prisma | Prisma v7 |
| DB Host | Supabase | — |
| PDF | @react-pdf/renderer | 4.3.2 |
| Validation | Zod | v4 |
| Deployment | Vercel | — |

---

## Project Structure

```
swms-ai/
├── src/
│   ├── app/
│   │   ├── (marketing)/          # Landing page (route group)
│   │   │   └── page.tsx
│   │   ├── generate/
│   │   │   └── page.tsx          # Conversational SWMS generator
│   │   ├── preview/[swmsId]/
│   │   │   └── page.tsx          # SWMS preview + payment gate
│   │   ├── success/
│   │   │   └── page.tsx          # Post-payment success page
│   │   └── api/
│   │       ├── generate-swms/    # POST — calls Claude, saves to DB
│   │       ├── generate-pdf/     # GET  — renders PDF (payment-gated)
│   │       ├── checkout/         # POST — creates Stripe Checkout session
│   │       └── webhooks/stripe/  # POST — Stripe webhook (marks paid)
│   ├── components/
│   │   ├── generate/
│   │   │   ├── ChatFlow.tsx      # Multi-step conversational UI state machine
│   │   │   └── ChatMessage.tsx   # Bot/user message bubbles
│   │   ├── preview/
│   │   │   └── PaymentGate.tsx   # Paid/unpaid CTA panel
│   │   ├── swms/
│   │   │   └── SwmsPreview.tsx   # Web preview of the SWMS document
│   │   ├── pdf/
│   │   │   ├── SwmsPdfDocument.tsx   # Root PDF document component
│   │   │   ├── PdfHeader.tsx         # Document header with metadata
│   │   │   ├── PdfStepTable.tsx      # Work steps + hazard tables
│   │   │   ├── PdfHrcwChecklist.tsx  # 18-category HRCW grid
│   │   │   └── PdfSignatures.tsx     # Signature rows
│   │   └── ui/
│   │       ├── Button.tsx        # Primary/secondary/ghost/danger variants
│   │       ├── Card.tsx          # Selectable and hover card
│   │       ├── Input.tsx         # Text input with label/error
│   │       ├── Badge.tsx         # Status + RiskBadge (Low/Medium/High/Extreme)
│   │       └── StepIndicator.tsx # Progress dots and numbered steps
│   ├── hooks/
│   │   └── useSwmsForm.ts        # Multi-step form state machine
│   ├── lib/
│   │   ├── claude.ts             # Anthropic API client + SWMS generation logic
│   │   ├── prisma.ts             # Prisma client singleton (with pg driver adapter)
│   │   ├── stripe.ts             # Stripe client singleton
│   │   ├── constants/
│   │   │   ├── trades.ts         # 13 supported trade types
│   │   │   ├── states.ts         # 5 Australian states + WHS legislation refs
│   │   │   └── hrcw.ts           # 18 HRCW categories from Schedule 3 WHS Regs
│   │   ├── schemas/
│   │   │   ├── swms-request.schema.ts    # Zod: API request validation
│   │   │   └── swms-document.schema.ts   # Zod: Claude output validation
│   │   └── prompts/
│   │       └── swms-system-prompt.ts     # State-aware system prompt builder
│   ├── types/
│   │   └── swms.ts               # TypeScript interfaces for SwmsDocument
│   └── __tests__/
│       ├── schemas/              # Unit tests for Zod schemas
│       ├── api/                  # Integration tests for API routes
│       └── fixtures/             # Shared test data
├── prisma/
│   └── schema.prisma             # DB schema
├── prisma.config.ts              # Prisma v7 config (migration connection URL)
└── CLAUDE.md                     # Claude Code project config
```

---

## Core User Flow

```
1. / (landing)
   └─▶ "Create SWMS" → /generate

2. /generate  (ChatFlow.tsx)
   ├── Step 1: Select trade (12 trade buttons)
   ├── Step 2: Describe the job (textarea, min 20 chars)
   ├── Step 3: Select Australian state (NSW/VIC/QLD/WA/SA)
   ├── Step 4: Enter site address
   └── POST /api/generate-swms
       └─▶ Redirect to /preview/[swmsId]

3. /preview/[swmsId]
   ├── Full SWMS rendered in browser (SwmsPreview)
   └── PaymentGate (right panel)
       ├── [unpaid] → POST /api/checkout → Stripe Checkout → success_url
       └── [paid]   → GET /api/generate-pdf → PDF download

4. Stripe Checkout
   ├── success_url: /preview/[swmsId]?session_id={CHECKOUT_SESSION_ID}
   │   └── Page verifies session with Stripe, marks DB paid (fallback)
   ├── cancel_url:  /preview/[swmsId]?cancelled=true
   └── Webhook: /api/webhooks/stripe (primary payment confirmation)

5. /success?swmsId=[id]  (post-payment landing)
   └── Download PDF + re-download anytime from bookmarked URL
```

---

## API Reference

### `POST /api/generate-swms`

Generates a SWMS document via Claude AI and saves it to the database.

**Request body:**
```json
{
  "tradeType": "electrician",
  "jobDescription": "Rewiring a 3-bedroom house in Parramatta — replacing switchboard and all circuits",
  "state": "NSW",
  "siteAddress": "42 Smith Street, Parramatta NSW 2150",
  "companyName": "ABC Electrical Pty Ltd",
  "abn": "12 345 678 901"
}
```

`companyName` and `abn` are optional.

**Response:**
```json
{
  "id": "uuid-v4",
  "swms": { /* SwmsDocument */ }
}
```

**Notes:**
- `maxDuration: 60` (Vercel serverless limit)
- Uses `claude-sonnet-4-6` with `max_tokens: 4096`
- Auto-retries with correction prompt if Claude returns invalid JSON or fails Zod validation
- HRCW checklist is expanded server-side from compact applicable-IDs format

---

### `GET /api/generate-pdf?swmsId={uuid}`

Generates and streams a PDF of the SWMS. **Requires prior payment.**

**Response:** `application/pdf` stream, filename `SWMS-{id[:8]}.pdf`

| Status | Meaning |
|--------|---------|
| `200` | PDF bytes |
| `400` | Missing swmsId |
| `402` | Payment required |
| `404` | SWMS not found |
| `500` | PDF generation failed |

---

### `POST /api/checkout`

Creates a Stripe Checkout session for a given SWMS.

**Request body:**
```json
{ "swmsId": "uuid-v4" }
```

**Response:**
```json
{ "url": "https://checkout.stripe.com/..." }
```

If already paid:
```json
{ "alreadyPaid": true, "downloadUrl": "/api/generate-pdf?swmsId=..." }
```

---

### `POST /api/webhooks/stripe`

Handles `checkout.session.completed` events. Verifies the Stripe webhook signature and marks the `SwmsDocument` record as paid with `paidAt` timestamp and `stripePaymentIntentId`.

---

## Database Schema

```prisma
model SwmsDocument {
  id                    String    @id @default(uuid())
  tradeType             String
  state                 String
  siteAddress           String
  swmsJson              Json      // Full SwmsDocument stored as JSON
  stripeSessionId       String?
  stripePaymentIntentId String?
  paidAt                DateTime?
  downloadCount         Int       @default(0)
  createdAt             DateTime  @default(now())
  updatedAt             DateTime  @updatedAt

  @@index([stripeSessionId])
}
```

No user accounts in MVP. Access is UUID-based — whoever has the link can view and re-download.

---

## SWMS Document Structure

The canonical `SwmsDocument` TypeScript type (`src/types/swms.ts`):

```typescript
{
  metadata: {
    jobTitle: string
    companyName: string
    abn?: string
    date: string               // DD/MM/YYYY
    state: 'NSW' | 'VIC' | 'QLD' | 'WA' | 'SA'
    whsLegislation: string     // e.g. "WHS Act 2011 (NSW) & WHS Regulation 2017 (NSW)"
  }
  scopeOfWork: {
    description: string
    location: string
    duration: string           // e.g. "2 days"
  }
  personsCondutingWork: Array<{
    role: string               // e.g. "Licensed Electrician", "Apprentice"
    qualifications: string[]   // e.g. ["Electrical Contractor Licence NSW"]
  }>
  plantAndEquipment: Array<{
    name: string
    riskControls: string
  }>
  workSteps: Array<{           // minimum 4 steps
    stepNumber: number
    name: string
    description: string
    hazards: Array<{
      description: string
      riskRating: 'Low' | 'Medium' | 'High' | 'Extreme'
      controlMeasures: Array<{
        measure: string        // specific, actionable — not generic "Wear PPE"
        controlType: 'Elimination' | 'Substitution' | 'Isolation' | 'Engineering' | 'Administrative' | 'PPE'
      }>
    }>
  }>
  hrcwChecklist: Array<{       // exactly 18 items, ids 1–18
    id: number
    name: string
    applicable: boolean
    details?: string           // explanation when applicable
  }>
  signatures: Array<{
    role: string               // Worker / Supervisor / Site Manager
    name: string               // blank — filled on site
    date: string               // blank — filled on site
  }>
}
```

---

## Australian WHS Compliance

SWMS AI generates documents compliant with the relevant state legislation:

| State | Act | Regulation |
|-------|-----|-----------|
| NSW | Work Health and Safety Act 2011 | WHS Regulation 2017 |
| VIC | Occupational Health and Safety Act 2004 | OHS Regulations 2017 |
| QLD | Work Health and Safety Act 2011 | WHS Regulation 2011 |
| WA  | Work Health and Safety Act 2020 | WHS (General) Regulations 2022 |
| SA  | Work Health and Safety Act 2012 | WHS Regulations 2012 |

**18 HRCW categories** (Schedule 3, WHS Regulations):

| # | Category |
|---|---------|
| 1 | Work at Heights (>2m fall risk) |
| 2 | Telecommunications Tower Work |
| 3 | Demolition of Load-bearing Structure |
| 4 | Disturbance of Asbestos |
| 5 | Structural Alterations Requiring Temporary Support |
| 6 | Work in Confined Space |
| 7 | Work in Shaft/Trench Deeper than 1.5m |
| 8 | Work Using Explosives |
| 9 | Work Near Pressurised Gas Distribution Main |
| 10 | Work Near Energised Electrical Installation |
| 11 | Work in Contaminated or Flammable Atmosphere |
| 12 | Tilt-up or Precast Concrete |
| 13 | Work Near Traffic |
| 14 | Work Near Energised Train Lines |
| 15 | Diving Work |
| 16 | Work on or Near Artificial Lighting Installation |
| 17 | Work Involving a Structural Steel Element |
| 18 | Work Using Powered Mobile Plant |

**Control measure hierarchy:** Elimination → Substitution → Isolation → Engineering → Administrative → PPE

> **Disclaimer:** AI-generated SWMS documents must be reviewed and approved by a competent person before use on site. This tool does not constitute legal advice.

---

## Local Development

### Prerequisites

- Node.js 20+
- PostgreSQL database (local or Supabase)
- Stripe account (test mode)
- Anthropic API key

### Setup

```bash
# Clone and install dependencies
git clone https://github.com/your-org/swms-ai.git
cd swms-ai
npm install

# Configure environment variables
cp .env.example .env.local
# Edit .env.local and fill in all required values

# Run database migrations
npx prisma migrate dev

# Start development server
npm run dev
```

App runs at `http://localhost:3000`.

### Stripe Webhooks (local testing)

```bash
# Install Stripe CLI: https://stripe.com/docs/stripe-cli
stripe listen --forward-to localhost:3000/api/webhooks/stripe
# Copy the whsec_... secret printed to STRIPE_WEBHOOK_SECRET in .env.local
```

### Useful Commands

```bash
npm run dev              # Dev server with Turbopack
npm run build            # Production build
npm run lint             # ESLint
npm test                 # Jest (unit + integration)
npx prisma studio        # DB GUI at localhost:5555
npx prisma migrate dev   # Apply schema changes
npx prisma generate      # Regenerate client after schema change
```

---

## Environment Variables

```env
# Anthropic
ANTHROPIC_API_KEY=sk-ant-...

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_ID=price_...          # $7 AUD one-time price from Stripe Dashboard

# Database
DATABASE_URL=postgresql://postgres:[password]@[host]:5432/postgres

# App
NEXT_PUBLIC_BASE_URL=http://localhost:3000   # No trailing slash. Production: https://your-domain.com
```

---

## Running Tests

```bash
npm test                              # All tests
npm test -- --watch                   # Watch mode
npm test -- --coverage                # Coverage report
npm test -- schemas/                  # Schema validation tests only
npm test -- api/generate-swms         # SWMS generation API tests
npm test -- api/webhook               # Stripe webhook handler tests
```

Test coverage:
- `src/__tests__/schemas/` — Zod schema validation (valid/invalid inputs)
- `src/__tests__/api/generate-swms.test.ts` — mocked Claude + Prisma
- `src/__tests__/api/webhook.test.ts` — Stripe signature verification and DB update

---

## Deployment

### Vercel (recommended)

```bash
vercel --prod
```

Set all environment variables in **Vercel Dashboard → Project → Settings → Environment Variables**.

**Key Vercel configuration:**
- `maxDuration: 60` is set on `/api/generate-swms` and `/api/generate-pdf` — requires Vercel Pro plan (Hobby plan has a 10s limit)
- Add `https://your-domain.vercel.app/api/webhooks/stripe` as a webhook endpoint in the Stripe Dashboard with event `checkout.session.completed`

**Run migrations before deploying:**
```bash
npx prisma migrate deploy
```

---

## Design System

Custom Tailwind v4 design system defined via `@theme` in `src/app/globals.css`.

**Colour palette:**

| Token | Value | Usage |
|-------|-------|-------|
| `canvas-100` | `#F7F6F3` | Page background |
| `stone-50` → `stone-900` | Warm neutrals | Text, borders, surfaces |
| `teal-700` | `#1B6B6B` | Primary (buttons, accents, links) |
| `emerald-*` | Muted green | Success states |
| `amber-*` | Muted orange | Warnings, HRCW alerts |
| `rose-*` | Muted red | Error states |

**Typography:** DM Sans via `next/font/google` — 400/500/600 weights. WCAG AA contrast ratio 5.6:1 (teal on white).

**Component conventions:**
- Cards: `bg-white border border-stone-200 rounded-xl`
- Primary button: `bg-teal-700 hover:bg-teal-800 text-white border border-teal-800`
- Focus rings: `ring-2 ring-teal-700/15`
- No shadows — flat, matte aesthetic (Notion/Linear-inspired)

---

## Phase 2 Roadmap

The MVP covers: generate → preview → pay → download. Below is the prioritised next phase.

### High Priority

**User Accounts & SWMS History**
- Magic-link or Google OAuth sign-in (no passwords)
- Dashboard listing all previously generated SWMS documents
- One-click re-download without needing to bookmark URLs
- Team accounts — share SWMS documents across a company

**Inline SWMS Editor**
- Edit generated content before downloading — fix AI mistakes
- Add/remove/reorder work steps
- Edit hazard descriptions and control measures
- Risk rating selector with visual 5×5 risk matrix
- Save edits as a new revision (versioning)

**Email Delivery**
- Send PDF to an email address on purchase confirmation
- Re-download link delivered to inbox — no more lost bookmark

### Medium Priority

**Voice Input**
- Record job description by voice on mobile
- Whisper API transcription fed directly into generation
- Critical UX for tradies on site who can't type easily

**Additional States & New Zealand**
- ACT, NT, TAS (omitted from MVP due to lower population)
- New Zealand — HSWA 2015 + Task Analysis format

**Company Branding**
- Upload company logo for the PDF header
- Pre-fill ABN, company name, and default supervisor
- Custom accent colour on PDF cover page

**Templates**
- Save common job types as reusable templates
- Template library with community-contributed SWMS starters
- Auto-suggest template based on trade + job description keywords

### Lower Priority / Future

**Bulk & Subscription Pricing**
- 5-pack and 20-pack bundles at a discount
- Monthly subscription for high-volume users (labour hire companies)
- Stripe Customer Portal for self-service billing

**Developer API**
- REST API for integrating SWMS generation into third-party tools (scheduling apps, job management platforms)
- Webhooks for generation and payment events
- API keys with rate limits and usage dashboard

**Compliance Monitoring**
- Alert users when state WHS regulations are updated
- Annual review reminders for saved SWMS documents
- Audit trail and version history per document

**Mobile App**
- React Native app (iOS + Android)
- Offline PDF storage on device
- Push notification reminders for expiring SWMS documents
- QR code on PDF for quick on-site identity verification
