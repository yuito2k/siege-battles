<template>
  <div class="min-h-screen flex items-center justify-center" style="background: var(--bg);">
    <div class="text-center animate-fade-up">
      <div class="spinner mx-auto mb-4" style="width: 32px; height: 32px;"></div>
      <p style="color: var(--text-secondary); margin-bottom: 0.5rem;">Signing you in...</p>
      <p v-if="error" style="color: var(--danger); font-size: 0.85rem;">{{ error }}</p>
    </div>
  </div>
</template>

<script setup>
import { useSupabase } from '~/utils/supabase.js'
import { useAuthStore } from '~/stores/authStore.js'

const auth = useAuthStore()
const error = ref('')

onMounted(async () => {
  const supabase = useSupabase()

  // Supabase puts the token in the URL hash (#access_token=...)
  // exchangeCodeForSession handles both hash-based and PKCE code-based flows
  const hashParams = new URLSearchParams(window.location.hash.substring(1))
  const code = new URLSearchParams(window.location.search).get('code')

  try {
    if (code) {
      // PKCE flow (newer Supabase default)
      const { data, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)
      if (exchangeError) throw exchangeError
      if (data.session?.user) {
        auth.user = data.session.user
        await auth.fetchProfile()
      }
    } else if (hashParams.get('access_token')) {
      // Implicit flow (older)
      const { data, error: sessionError } = await supabase.auth.getSession()
      if (sessionError) throw sessionError
      if (data.session?.user) {
        auth.user = data.session.user
        await auth.fetchProfile()
      }
    } else {
      // Just check if session exists (fallback)
      const { data } = await supabase.auth.getSession()
      if (data.session?.user) {
        auth.user = data.session.user
        await auth.fetchProfile()
      }
    }
  } catch (e) {
    console.error('[Callback] Auth error:', e)
    error.value = 'Sign in failed. Redirecting...'
  }

  // Always redirect home after 1s regardless
  setTimeout(() => navigateTo('/'), 1000)
})
</script>
