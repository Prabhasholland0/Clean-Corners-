# Clean Corners

A responsive home-care website with service discovery, transparent estimates, booking requests, customer tracking, and an owner/staff operations dashboard.

> A submitted request is an enquiry, not a confirmed appointment. Staff must agree and save the appointment details before confirming it.

## Who is this for?

| Audience | What they can do |
| --- | --- |
| Customers | Explore services, calculate an estimate, request a visit, and track acceptance using their reference and phone number. |
| Staff | Review enquiries, contact customers, save appointment details, assign teams, and record follow-ups. |
| Owner | Monitor request counts, confirmed visits, follow-ups, and estimated work value; edit pricing and export records. |

The owner and staff currently share one server-verified passcode and the same permissions. Individual accounts, role-based access, and per-user audit trails are not implemented.

## Features

- Responsive desktop and mobile layouts with the Clean Corners logo.
- Dedicated service pages with scope, exclusions, preparation guidance, packages, and equipment details.
- Shared pricing calculations used by the estimator, booking flow, and API.
- Three-step booking: choose service, home details, then contact and preferred date.
- Server-generated reference codes and duplicate-safe retries for the same request.
- Customer tracking using reference plus booking phone number.
- Owner overview, status filters, search, appointments, team assignment, notes, and follow-up dates.
- Authenticated pricing updates and CSV exports.
- FAQ and a consent-gated component for genuine customer photos and reviews.
- Keyboard focus handling in booking/staff dialogs and reduced-motion styles.

## Customer booking flow

```mermaid
flowchart TD
    A[Browse services] --> B[Choose package and quantities]
    B --> C[Review estimate]
    C --> D[Enter home and access details]
    D --> E[Enter contact and preferred date]
    E --> F[Submit request]
    F --> G{Server validates details and price}
    G -->|Invalid or price changed| H[Show error and retain form details]
    H --> C
    G -->|Valid| I[Save enquiry and return reference]
    I --> J[Staff reviews request]
    J --> K[Agree appointment date and time]
    K --> L[Staff confirms booking]
    L --> M[Complete service]
```

## Tracking and owner workflow

```mermaid
flowchart LR
    A[Customer enters reference and phone] --> B[Tracking API]
    B --> C{Both match?}
    C -->|No| D[Generic no-match message]
    C -->|Yes| E[Public booking status and appointment]
    F[Owner or staff signs in] --> G[Open enquiry]
    G --> H[Update status and appointment]
    H --> I[Save to server]
    I --> B
```

| Status | Customer meaning |
| --- | --- |
| New | Received; awaiting acceptance |
| Contacted | Under review; not confirmed yet |
| Inspection scheduled | Inspection needed before confirmation |
| Service confirmed | Accepted; agreed appointment is displayed |
| Completed | Service marked complete |
| Cancelled | No longer scheduled |

Tracking is refreshed manually. It does not expose staff notes, the customer's address, or internal team assignment. Tracking checks are limited per IP. This is reference-and-phone matching, not SMS/OTP verification.

## Technology and architecture

React 19, TypeScript, Vite, Tailwind CSS, Lucide icons, Express 5, Zod, and filesystem-backed JSON storage.

```mermaid
flowchart TB
    UI[React customer and staff UI] --> API[Express API]
    UI --> Q[Shared pricing module]
    API --> Q
    API --> V[Zod request validation]
    API --> AUTH[Staff credential verification]
    API --> STORE[Single-process JSON storage]
    STORE --> P[pricing.json]
    STORE --> E[enquiries.json]
```

## Run locally

Use Node.js 24 and npm (the tested environment).

```bash
git clone https://github.com/Prabhasholland0/Clean-Corners-.git
cd Clean-Corners-
npm ci
```

Copy `.env.example` to `.env` and replace the placeholder:

```env
ADMIN_SECRET=your-long-private-staff-passcode
PORT=3001
```

On PowerShell:

```powershell
Copy-Item .env.example .env
```

Edit `.env` locally. Do not commit it or put the passcode in frontend code.

Start two terminals:

```bash
# Terminal 1: backend
npm run server
```

```bash
# Terminal 2: frontend
npm run dev
```

Open the Local URL printed by Vite, normally `http://localhost:5173`. Vite forwards `/api` requests to port 3001. Keep the backend on port 3001 for the default development proxy.

### Staff login

1. Click **Staff login** in the desktop header, or **Staff portal** inside the mobile menu.
2. Enter the value configured as `ADMIN_SECRET`.
3. Review the dashboard and open an enquiry to update it.
4. Save an agreed appointment date and time before selecting Confirmed.
5. Use Refresh to retrieve new enquiries. Sign out when finished.

There is no default production password. Without `ADMIN_SECRET`, staff access is unavailable. Restart the backend after changing environment variables. Closing the staff workspace clears its in-memory login.

### Customer tracking

Open `/track`, enter the reference shown on the booking-success screen, and the phone number used for that booking. Select **Check booking status**. After an owner update, select **Refresh booking status** to retrieve it.

## Owner dashboard

The dashboard shows total enquiries, requests awaiting contact, confirmed bookings, follow-ups due, and today's confirmed visits. The confirmed-work value is the sum of booking estimates, **not collected revenue**. Staff can assign teams, record notes and follow-up dates, and export records to CSV.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Vite development frontend |
| `npm run server` | Express API |
| `npm run build` | Type-check and build frontend |
| `npm start` | Serve API and built frontend |
| `npm test` | Isolated pricing and API integration tests |
| `npm run preview` | Frontend build preview; use the Express server for full-stack validation |
| `npm run lint` | Run configured Oxlint checks |

## Project structure

```text
public/                 Logo, photography, favicon, sitemap
src/
  components/           Customer pages, booking, tracking, staff dashboard
  data/                 Default pricing, customer content, approved proof entries
  hooks/useDialog.ts    Dialog focus and keyboard handling
  lib/pricing.ts        Shared quote calculations and date helpers
  services/api.ts       Frontend API requests
  types/                Shared data types
  App.tsx               Page composition and route selection
  index.css             Responsive application styles
server/
  index.ts              API routes, validation, authentication, static hosting
  storage.ts            Persistent JSON reads and atomic writes
tests/
  booking-flow.test.ts  Current isolated integration suite
```

## Pricing and data

`src/data/defaultPricing.ts` seeds pricing when the data directory is first created. Staff edits are persisted to the runtime pricing file. Package rates determine advertised starting rates; quote calculations include service/global minimums and optional priority fees. The server recalculates submissions and rejects stale estimates.

Runtime storage defaults to `server/data`. Set `DATA_DIR` to an absolute persistent directory to override it. Enquiry records and runtime prices are excluded from Git. They are created on first startup; existing runtime records are not included in this repository publication.

Back up runtime storage. This implementation is for a single server process. Before scaling to multiple instances, migrate to a transactional database. Do not use ephemeral server storage for real bookings.

## API overview

| Method | Route | Access |
| --- | --- | --- |
| GET | `/api/health` | Public |
| GET | `/api/pricing` | Public |
| POST | `/api/enquiries` | Public; validated selection, contact, date, request ID, and estimate |
| POST | `/api/track-booking` | Reference and matching phone required |
| GET | `/api/enquiries` | Staff |
| PATCH | `/api/enquiries/:id` | Staff |
| PUT | `/api/pricing` | Staff |
| GET | `/api/enquiries/export` | Staff |
| GET | `/api/audit` | Staff; manual review notice, not launch certification |

Staff endpoints accept the credential in the `x-admin-token` header, not a URL parameter. Keep deployment traffic behind HTTPS.

## Tests

`npm test` starts a temporary server with a random test credential and isolated storage, then cleans up. It does not change real business data.

Coverage includes shared calculations, minimum charges, zero priority fee, invalid quantities, authentication, invalid form input, stale-price rejection, persistence, duplicate retries, appointment confirmation guards, notes preservation, CSV access, direct page routes, tracking status, private-field exclusion, and honest network-failure handling.

The legacy `tests/test_site.js` belongs to the original prototype and is not the current test command.

## Photos, reviews, and content

Add genuine before/after photos, team photos, and approved reviews through `src/data/customerProof.ts`. Host files under `public/`, set service IDs and captions, and mark consent only when permission has been obtained. Empty proof sections stay hidden. Existing illustrative service photos must not be presented as customer results.

Customer-facing summaries and FAQs live in `src/data/customerContent.ts`. Review business claims, prices, contact information, and policies before publishing.

## Vercel deployment

The project now includes a Vercel API entry point and a Supabase storage adapter. Follow [DEPLOYMENT.md](DEPLOYMENT.md) for database migration and server-only environment variables. Live deployment requires a selected database and Vercel account access. The JSON-storage notes above apply to local mode only.

## Traditional server deployment

Run `npm ci`, `npm run build`, then `npm start`. The server serves `dist` and API routes on loopback. Place an HTTPS reverse proxy in front of it and supply `ADMIN_SECRET` and persistent `DATA_DIR` through the hosting environment. The current start command uses `tsx`, so do not omit development dependencies without first introducing a compiled backend build.

A static-only host such as GitHub Pages cannot run this backend. Other frontend hosts must configure API forwarding and SPA route rewrites. Service titles and metadata update client-side; server rendering and service-specific social previews are not implemented.

## Current limits

- Shared staff credentials; no separate owner roles, individual staff accounts, password recovery, or per-user audit history.
- Manual dashboard and tracking refresh; no automatic email, SMS, WhatsApp notifications, or OTP delivery.
- No online payment collection, payment reconciliation, or live technician location.
- Single-process JSON persistence rather than a database.
- Production hosting, backups, HTTPS, credentials, and approved customer media must be configured separately.

Publishing this repository does not deploy the website or configure these services.
