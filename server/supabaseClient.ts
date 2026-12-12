import type {SupabaseClient} from '@supabase/supabase-js';
import {createClient} from '@supabase/supabase-js';

import type {Database} from '../src/types/supabase';
import {assert} from '../src/utils/assert';

/**
 * Server-only Supabase client.
 *
 * Uses the `service_role` key, which bypasses Row Level Security, so it must
 * never reach the browser. Keep it out of any `'use client'` module tree and
 * never expose `SUPABASE_SERVICE_ROLE_KEY` with a `NEXT_PUBLIC_` prefix.
 *
 * For auth sessions (sign-in, cookies) keep using the anon key clients in
 * `server/supabaseServerClient.ts`, `proxy.ts` and `src/utils/supabase.ts`.
 */
export const getSupabaseClient = (): SupabaseClient<Database> => {
  assert(
    typeof window === 'undefined',
    'getSupabaseClient must only be called on the server',
  );

  const {NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY} = process.env;

  assert(NEXT_PUBLIC_SUPABASE_URL, 'NEXT_PUBLIC_SUPABASE_URL is not defined');
  assert(SUPABASE_SERVICE_ROLE_KEY, 'SUPABASE_SERVICE_ROLE_KEY is not defined');

  return createClient<Database>(
    NEXT_PUBLIC_SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    },
  );
};
