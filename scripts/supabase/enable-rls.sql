-- Lock down public access to github-stats data.
--
-- Run this manually in the Supabase SQL editor ONLY AFTER the server is
-- deployed with SUPABASE_SERVICE_ROLE_KEY (see server/supabaseClient.ts).
-- The service_role key bypasses RLS, so the app keeps working; the public
-- anon key loses all access to these tables.
--
-- This file is not part of the Prisma migrations and is never run by CI.

begin;

-- 1. Enable RLS with no policies: anon and authenticated roles get nothing.
alter table public._prisma_migrations enable row level security;
alter table public.images             enable row level security;
alter table public.news_letters       enable row level security;
alter table public.plugins            enable row level security;
alter table public.stats              enable row level security;
alter table public.trophies           enable row level security;
alter table public.user_plugins       enable row level security;
alter table public.users              enable row level security;

-- 2. Storage: the `public` bucket currently lets anyone upload, overwrite
--    and delete files. Uploads now go through the service_role key, so the
--    write policies can go. Files stay readable through their public URLs
--    because the bucket itself is public; the SELECT policy is kept.
drop policy if exists "public 1iv6gyx_0" on storage.objects; -- INSERT
drop policy if exists "public 1iv6gyx_2" on storage.objects; -- UPDATE
drop policy if exists "public 1iv6gyx_3" on storage.objects; -- DELETE

commit;

-- Rollback, if anything breaks:
--   alter table public.<table> disable row level security;
-- and recreate the storage policies from the Supabase dashboard.
