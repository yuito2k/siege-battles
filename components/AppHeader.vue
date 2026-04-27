<template>
  <header class="sticky top-0 z-10 px-6 py-4 flex items-center justify-between" style="background: rgba(10,10,15,0.92); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border);">

    <!-- Logo -->
    <NuxtLink to="/" class="flex items-center gap-2" style="text-decoration: none;">
      <span style="font-family: var(--font-display); font-weight: 800; font-size: 1.1rem; color: var(--text-primary);">SIEGE<span style="color: var(--accent);">.</span></span>
    </NuxtLink>

    <!-- Nav links -->
    <nav class="hidden md:flex items-center gap-6" style="font-size: 0.875rem; color: var(--text-muted);">
      <NuxtLink to="/" style="color: var(--text-muted); text-decoration: none;" active-class="text-white">Play</NuxtLink>
      <NuxtLink to="/leaderboard" style="color: var(--text-muted); text-decoration: none;" active-class="text-white">Leaderboard</NuxtLink>
      <NuxtLink v-if="auth.isLoggedIn" to="/profile" style="color: var(--text-muted); text-decoration: none;" active-class="text-white">Profile</NuxtLink>
    </nav>

    <!-- Auth section -->
    <div class="flex items-center gap-3">
      <!-- Logged in -->
      <template v-if="auth.isLoggedIn">
        <div class="hidden md:flex items-center gap-2">
          <div class="w-7 h-7 rounded-full overflow-hidden flex-shrink-0" style="background: var(--bg-elevated); border: 1px solid var(--border-bright);">
            <img v-if="auth.avatarUrl" :src="auth.avatarUrl" class="w-full h-full object-cover" />
            <div v-else class="w-full h-full flex items-center justify-center text-xs" style="color: var(--accent); font-family: var(--font-display);">
              {{ auth.displayName[0]?.toUpperCase() }}
            </div>
          </div>
          <span style="font-size: 0.85rem; color: var(--text-secondary);">{{ auth.displayName }}</span>
          <span class="px-2 py-0.5 rounded text-xs" style="background: var(--accent-dim); color: var(--accent); font-family: var(--font-display);">{{ auth.ceoRank }}</span>
        </div>
        <button class="btn-secondary" style="padding: 0.4rem 1rem; font-size: 0.8rem;" @click="auth.logout()">Logout</button>
      </template>

      <!-- Guest -->
      <template v-else>
        <button class="btn-secondary" style="padding: 0.4rem 1rem; font-size: 0.8rem;" @click="auth.openAuth('login')">Sign In</button>
        <button class="btn-primary" style="padding: 0.4rem 1rem; font-size: 0.8rem;" @click="auth.openAuth('signup')">Sign Up</button>
      </template>
    </div>
  </header>
</template>

<script setup>
import { useAuthStore } from '~/stores/authStore.js'
const auth = useAuthStore()
</script>
