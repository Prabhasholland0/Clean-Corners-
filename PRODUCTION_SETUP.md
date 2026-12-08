# Clean Corners production project

- Supabase project: Clean Corners
- Project reference: hwyotnnzzrdpmfkcmobw
- Region: Mumbai (ap-south-1)
- Dashboard: https://supabase.com/dashboard/project/hwyotnnzzrdpmfkcmobw
- SUPABASE_URL: https://hwyotnnzzrdpmfkcmobw.supabase.co

Database migration applied and seven default service categories seeded. RLS and client-access restrictions verified. Database insert/update checked in a rolled-back transaction. No local customer records were uploaded.

Website: https://clean-corners.vercel.app

Vercel is deployed. SUPABASE_URL and ADMIN_SECRET are configured in the production environment. Public homepage, tracking and service routes return 200; API health returns 200; unauthenticated staff requests return 401.

SUPABASE_SECRET_KEY is configured as a server-only Production secret in Vercel. It is not stored in the repository. Never commit the key or put it in a VITE_ variable.

Production verification passed: live pricing, saved booking receipt, duplicate-request prevention, authenticated staff queue, owner confirmation with appointment details, reference-plus-phone tracking, wrong-phone rejection, and private-note protection. Both labelled deployment test records were cancelled after verification. JSON object comparisons are order-independent to support Supabase JSONB responses.

Vercel's automatic GitHub connection requires a GitHub Login Connection in the Vercel account. CLI deployments work independently.
