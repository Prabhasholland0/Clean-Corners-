# Clean Corners production project

- Supabase project: Clean Corners
- Project reference: hwyotnnzzrdpmfkcmobw
- Region: Mumbai (ap-south-1)
- Dashboard: https://supabase.com/dashboard/project/hwyotnnzzrdpmfkcmobw
- SUPABASE_URL: https://hwyotnnzzrdpmfkcmobw.supabase.co

Database migration applied and seven default service categories seeded. RLS and client-access restrictions verified. Database insert/update checked in a rolled-back transaction. No local customer records were uploaded.

Website: https://clean-corners.vercel.app

Vercel is deployed. SUPABASE_URL and ADMIN_SECRET are configured in the production environment. Public homepage, tracking and service routes return 200; API health returns 200; unauthenticated staff requests return 401.

Remaining: add the server-only SUPABASE_SECRET_KEY to the ignored local .env file, transfer it to Vercel Production, and redeploy. Pricing and booking storage will not work until this is configured. Never commit the key or put it in a VITE_ variable. Production booking, tracking and staff updates still require end-to-end verification against Supabase.

Vercel's automatic GitHub connection requires a GitHub Login Connection in the Vercel account. CLI deployments work independently.
