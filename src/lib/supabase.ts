import 'server-only';
import { createClient } from '@supabase/supabase-js';
export function adminDb(){const u=process.env.NEXT_PUBLIC_SUPABASE_URL,k=process.env.SUPABASE_SERVICE_ROLE_KEY;if(!u||!k)throw new Error('Supabase server credentials are missing');return createClient(u,k,{auth:{persistSession:false,autoRefreshToken:false}})}
