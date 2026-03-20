# SWMS AI — Claude Code Project Config

## Project
AI-powered Safe Work Method Statement generator for Australian tradies.
Conversational input → structured SWMS → compliant PDF → Stripe payment.

## Stack
- Next.js 14 (App Router, TypeScript, Tailwind CSS)
- Anthropic Claude API (claude-sonnet-4-20250514) for SWMS generation
- Stripe for payments ($7 AUD per SWMS, pay-per-use)
- @react-pdf/renderer for PDF generation
- Prisma + PostgreSQL (Supabase) for storing generated SWMS
- Vercel for deployment

## Key env vars
ANTHROPIC_API_KEY=
STRIPE_SECRET_KEY=
STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRICE_ID=          # $7 AUD one-time price
DATABASE_URL=              # Supabase PostgreSQL connection string
NEXT_PUBLIC_BASE_URL=      # https://your-domain.vercel.app

## Core user flow
1. Tradie lands on page, clicks "Create SWMS"
2. Conversational UI asks: trade type, job description, work location,
   state (NSW/VIC/QLD/SA/WA), high-risk activities (HRCW checklist)
3. Claude generates structured SWMS JSON via /api/generate-swms
4. Live preview renders on screen
5. Tradie clicks "Download PDF" → Stripe checkout ($7 AUD)
6. On payment success → PDF generated → download link shown
7. SWMS saved to DB with UUID for re-download

## SWMS output structure (always generate this shape)
- Document metadata: job title, company, date, state, ABN
- Scope of work: description, location, duration
- Persons conducting work: roles, qualifications
- Plant & equipment list
- Steps (array): step name, hazards[], risk rating, control measures[]
- HRCW checklist: which of 18 categories apply
- Signatures section: worker, supervisor, date

## Australian WHS compliance rules
- Must reference the relevant state WHS Act/Regs (not just Safe Work Australia)
- NSW: Work Health and Safety Act 2011 + WHS Regulation 2017
- VIC: Occupational Health and Safety Act 2004 + OHS Regulations 2017
- QLD: Work Health and Safety Act 2011 + WHS Regulation 2011
- WA: Work Health and Safety Act 2020 + WHS Regulations 2022
- HRCW categories must match Schedule 3 of WHS Regs exactly
- Control measures must follow the Hierarchy of Controls order

## Code conventions
- All API routes use Zod validation on request/response
- Use server actions for form submissions where possible
- PDF generation always happens server-side (never client-side)
- Stripe webhook must verify signature before processing
- Never log or store raw job descriptions containing PII
- All monetary amounts in AUD cents (Stripe standard)

## Testing
- Unit tests for SWMS schema validation (Zod)
- Integration test for /api/generate-swms with mock Claude response
- E2E test for full flow: fill form → preview → mock payment → download
- Run: npm test

## Key commands (in Claude Code)
/plan          — plan a feature before building
/tdd           — write tests first
/code-review   — review before committing
/build-fix     — fix TypeScript or build errors
/e2e           — generate Playwright tests