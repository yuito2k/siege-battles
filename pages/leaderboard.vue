<template>
  <div class="min-h-screen" style="background: var(--bg);">
    <div class="fixed inset-0 pointer-events-none" style="background-image: linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px); background-size: 48px 48px;"></div>

    <AppHeader />
    <AuthModal />

    <div class="relative max-w-4xl mx-auto px-6 py-12">

      <!-- Header -->
      <div class="mb-10 animate-fade-up">
        <h1 style="font-size: 2.5rem; color: var(--text-primary); margin-bottom: 0.5rem;">Leaderboard</h1>
        <p style="color: var(--text-secondary);">Top CEOs ranked by performance score</p>
      </div>

      <!-- Filters -->
      <div class="flex items-center gap-4 flex-wrap mb-8 animate-fade-up stagger-1">
        <!-- Time filter -->
        <div class="flex gap-2">
          <button v-for="t in timeFilters" :key="t.id"
            class="pill" :class="{ selected: timeFilter === t.id }"
            @click="timeFilter = t.id; load()">
            {{ t.label }}
          </button>
        </div>

        <!-- Scenario filter -->
        <select v-model="scenarioFilter" @change="load()"
          class="px-4 py-2 rounded-xl text-sm"
          style="background: var(--bg-elevated); border: 1px solid var(--border-bright); color: var(--text-secondary); cursor: pointer; outline: none;">
          <option value="">All Scenarios</option>
          <option v-for="s in SCENARIOS" :key="s.id" :value="s.id">{{ s.emoji }} {{ s.title }}</option>
        </select>
      </div>

      <!-- Your rank callout -->
      <div v-if="auth.isLoggedIn && myRank" class="mb-6 px-5 py-3 rounded-xl flex items-center gap-3 animate-fade-up stagger-2"
        style="background: var(--accent-dim); border: 1px solid rgba(200,240,74,0.3);">
        <span style="color: var(--accent); font-size: 1.1rem;">🎯</span>
        <p style="font-size: 0.875rem; color: var(--accent);">
          Your current rank: <strong>#{{ myRank }}</strong> globally
          <span style="color: var(--text-muted); margin-left: 4px;">· Best score: {{ auth.bestScore }}</span>
        </p>
      </div>

      <!-- Table -->
      <div class="card p-6 animate-fade-up stagger-3">
        <LeaderboardTable :entries="entries" :loading="loading" />
      </div>

      <!-- CTA -->
      <div class="text-center mt-10 animate-fade-up stagger-4">
        <NuxtLink to="/">
          <button class="btn-primary">Play Now →</button>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { SCENARIOS } from '~/utils/prompts.js'
import { useAuthStore } from '~/stores/authStore.js'
import { useGame } from '~/composables/useGame.js'

const auth = useAuthStore()
const { fetchLeaderboard, fetchMyRank } = useGame()

const timeFilter = ref('global')
const scenarioFilter = ref('')
const entries = ref([])
const loading = ref(true)
const myRank = ref(null)

const timeFilters = [
  { id: 'global', label: '🏆 All Time' },
  { id: 'weekly', label: '📅 This Week' },
]

const load = async () => {
  loading.value = true
  entries.value = await fetchLeaderboard(timeFilter.value, scenarioFilter.value || null)
  loading.value = false
}

onMounted(async () => {
  await load()
  if (auth.isLoggedIn) {
    myRank.value = await fetchMyRank(scenarioFilter.value || null)
  }
})
</script>
