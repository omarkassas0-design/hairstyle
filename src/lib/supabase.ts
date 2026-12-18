import 'server-only';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

function supabaseUrl() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL');
  return url;
}

/** Server-only elevated client. Never import this into a Client Component. */
export function adminDb(): SupabaseClient {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY');
  return createClient(supabaseUrl(), key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { 'X-Client-Info': 'rawan-salon-server' } },
  });
}

/** Public read-only client. RLS remains enabled; used only for public catalogue data. */
export function publicDb(): SupabaseClient {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!key) throw new Error('Missing NEXT_PUBLIC_SUPABASE_ANON_KEY');
  return createClient(supabaseUrl(), key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { 'X-Client-Info': 'rawan-salon-public' } },
  });
}

/** Prefer server key when configured; otherwise rely on the table's public-read RLS policy. */
export function publicReadDb(): SupabaseClient {
  return process.env.SUPABASE_SERVICE_ROLE_KEY ? adminDb() : publicDb();
}
