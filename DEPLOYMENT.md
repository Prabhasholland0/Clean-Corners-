# Vercel + Supabase deployment

The Vercel backend is `api/index.ts`, which exports the Express app without opening a server port. `vercel.json` builds Vite, routes API traffic, and supports direct service-page and tracking URLs.

## Required configuration

1. Select or create a dedicated Supabase project.
2. Apply `supabase/migrations/202612080001_booking_storage.sql` in its SQL editor (once).
3. Import this GitHub repository into Vercel as a Vite project.
4. Add these server-side environment variables for the intended environment:
   - `SUPABASE_URL`: the project's HTTPS API URL.
   - `SUPABASE_SECRET_KEY`: a Supabase backend secret key (or legacy service-role key).
   - `ADMIN_SECRET`: a long, private staff login passcode.
5. Deploy. Do not put these keys in `VITE_` variables, source code, or chat.
6. Test `/api/health`, live pricing, a booking request, staff login, confirmation, and customer tracking on the deployed URL.

The tables have RLS enabled and revoke access from anonymous and authenticated client roles. Only the server's service-role access can use them. Pricing seeds from the default configuration on the first request; booking storage uses a unique request ID to prevent duplicate submissions across function instances. Staff changes use a database function that merges fields in one SQL update.

Local development still uses JSON when SUPABASE_URL is absent. Vercel does not fall back to filesystem storage. Existing local customer records are NOT automatically uploaded; any migration of real records should be handled separately.

## Verification and remaining production limits

`npm run build` checks frontend and backend types. `npm test` runs isolated local integration tests plus mocked cloud-adapter contract tests. Mocked tests do not prove live database permissions or deployed Vercel routing; those must be checked after setup.

Staff access currently uses a shared passcode. Tracking throttling is in-memory and instance-local; configure Vercel firewall/rate limits for production abuse protection. The dashboard loads all records in pages of 500; add server-side dashboard pagination for large datasets. Individual staff roles, OTP login, notification delivery, and payment collection are not implemented.
