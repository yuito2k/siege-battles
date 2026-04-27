<template>
  <Teleport to="body">
    <div v-if="auth.showAuthModal" class="fixed inset-0 z-50 flex items-center justify-center px-4" style="background: rgba(0,0,0,0.7); backdrop-filter: blur(8px);" @click.self="auth.closeAuth()">
      <div class="w-full max-w-md animate-fade-up" style="background: var(--bg-card); border: 1px solid var(--border-bright); border-radius: 20px; padding: 2rem;">

        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 style="font-size: 1.5rem; color: var(--text-primary);">{{ auth.authMode === 'login' ? 'Welcome back' : 'Join Siege Battles' }}</h2>
            <p style="color: var(--text-muted); font-size: 0.85rem; margin-top: 0.25rem;">{{ auth.authMode === 'login' ? 'Sign in to save your scores' : 'Create your CEO profile' }}</p>
          </div>
          <button @click="auth.closeAuth()" style="color: var(--text-muted); background: none; border: none; cursor: pointer; font-size: 1.5rem; line-height: 1;">×</button>
        </div>

        <!-- Error -->
        <div v-if="error" class="mb-4 px-4 py-3 rounded-xl" style="background: rgba(255,77,106,0.1); border: 1px solid rgba(255,77,106,0.3); color: var(--danger); font-size: 0.875rem;">
          {{ error }}
        </div>

        <!-- Success -->
        <div v-if="success" class="mb-4 px-4 py-3 rounded-xl" style="background: rgba(81,207,102,0.1); border: 1px solid rgba(81,207,102,0.3); color: var(--success); font-size: 0.875rem;">
          {{ success }}
        </div>

        <!-- Google OAuth -->
        <button class="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl mb-4 transition-all"
          style="background: var(--bg-elevated); border: 1px solid var(--border-bright); color: var(--text-primary); cursor: pointer; font-size: 0.95rem;"
          :disabled="loading"
          @click="loginGoogle"
        >
          <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          <span>Continue with Google</span>
        </button>

        <!-- Divider -->
        <div class="flex items-center gap-3 mb-4">
          <div style="flex: 1; height: 1px; background: var(--border);"></div>
          <span style="color: var(--text-muted); font-size: 0.8rem;">or</span>
          <div style="flex: 1; height: 1px; background: var(--border);"></div>
        </div>

        <!-- Email form -->
        <div class="flex flex-col gap-3">
          <div v-if="auth.authMode === 'signup'">
            <input v-model="username" type="text" placeholder="Your name"
              class="w-full px-4 py-3 rounded-xl text-sm"
              style="background: var(--bg-elevated); border: 1px solid var(--border-bright); color: var(--text-primary); outline: none;"
            />
          </div>
          <input v-model="email" type="email" placeholder="Email address"
            class="w-full px-4 py-3 rounded-xl text-sm"
            style="background: var(--bg-elevated); border: 1px solid var(--border-bright); color: var(--text-primary); outline: none;"
          />
          <input v-model="password" type="password" placeholder="Password"
            class="w-full px-4 py-3 rounded-xl text-sm"
            style="background: var(--bg-elevated); border: 1px solid var(--border-bright); color: var(--text-primary); outline: none;"
            @keyup.enter="submitEmail"
          />

          <button class="btn-primary w-full justify-center" :disabled="loading" @click="submitEmail">
            <div v-if="loading" class="spinner" style="width:16px;height:16px;border-color:rgba(0,0,0,0.2);border-top-color:#0a0a0f;"></div>
            <span>{{ auth.authMode === 'login' ? 'Sign In' : 'Create Account' }}</span>
          </button>
        </div>

        <!-- Toggle mode -->
        <p class="text-center mt-4" style="font-size: 0.85rem; color: var(--text-muted);">
          {{ auth.authMode === 'login' ? "Don't have an account?" : 'Already have an account?' }}
          <button @click="toggleMode" style="color: var(--accent); background: none; border: none; cursor: pointer; margin-left: 4px;">
            {{ auth.authMode === 'login' ? 'Sign up free' : 'Sign in' }}
          </button>
        </p>

        <p class="text-center mt-3" style="font-size: 0.75rem; color: var(--text-muted);">
          You can also play as a guest — scores won't be saved
        </p>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { useAuthStore } from '~/stores/authStore.js'
const auth = useAuthStore()

const email = ref('')
const password = ref('')
const username = ref('')
const loading = ref(false)
const error = ref('')
const success = ref('')

const toggleMode = () => {
  auth.authMode = auth.authMode === 'login' ? 'signup' : 'login'
  error.value = ''
  success.value = ''
}

const loginGoogle = async () => {
  loading.value = true
  error.value = ''
  try {
    await auth.loginWithGoogle()
  } catch (e) {
    error.value = e.message || 'Google login failed'
  } finally {
    loading.value = false
  }
}

const submitEmail = async () => {
  if (!email.value || !password.value) {
    error.value = 'Please fill in all fields'
    return
  }
  loading.value = true
  error.value = ''
  success.value = ''
  try {
    if (auth.authMode === 'login') {
      await auth.loginWithEmail(email.value, password.value)
    } else {
      await auth.signupWithEmail(email.value, password.value, username.value)
      success.value = 'Account created! Check your email to verify.'
    }
  } catch (e) {
    error.value = e.message || 'Authentication failed'
  } finally {
    loading.value = false
  }
}
</script>
