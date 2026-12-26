# ARCHORA Supabase setup

1. In the Supabase dashboard, open **SQL Editor**, paste and run the migration in `migrations/20261222000000_archora_admin_cms.sql`.
2. In **Authentication → Users**, create the admin user and confirm its email if email confirmation is enabled.
3. Copy that user's UUID from the Users table. In SQL Editor, grant admin access:

   ```sql
   insert into public.archora_admins (user_id)
   values ('AUTH_USER_UUID');
   ```

   Replace the placeholder with the UUID; do not add an admin role to a public signup flow.
4. Keep `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the local ignored `.env.local` file. Add the same two values to Vercel's environment variables for Production and Preview, then redeploy. A Supabase publishable key can be used as `VITE_SUPABASE_PUBLISHABLE_KEY` instead of the anon variable.
5. Visit `/admin` and sign in with that Auth user's email and password. Never put a Supabase `service_role` key in a `VITE_` variable or browser code.

The migration restricts article writes, inquiry reads/updates, and cover uploads to users in `archora_admins`. Published articles and their public cover images are readable without signing in. Contact submissions are also sent through the existing Web3Forms integration.

CMS articles appear in the public journal, but this site currently prerenders its existing sitemap pages at build time. Newly created article pages receive client-rendered metadata and may need a prerender/rebuild integration for reliable search-engine indexing.
