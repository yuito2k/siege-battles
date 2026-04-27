import { createClient } from '@supabase/supabase-js'

let _client = null

export function useSupabase() {
  if (_client) return _client

  const config = useRuntimeConfig()

  if (!config.public.supabaseUrl || !config.public.supabaseAnonKey) {
    console.error('[Supabase] Missing env vars: SUPABASE_URL or SUPABASE_ANON_KEY')
  }

  _client = createClient(
    config.public.supabaseUrl,
    config.public.supabaseAnonKey,
    {
      auth: {
        autoRefreshToken: true,
        persistSession: true,       // keeps session in localStorage
        detectSessionInUrl: true,   // picks up OAuth token from URL hash
      },
    }
  )
  return _client
}

export function useSupabaseAdmin() {
  const config = useRuntimeConfig()
  return createClient(
    config.public.supabaseUrl,
    config.supabaseServiceKey,
  )
}
