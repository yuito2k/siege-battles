<template>
  <div class="min-h-screen" style="background: var(--bg);">
    <div class="fixed inset-0 pointer-events-none" style="background-image: linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px); background-size: 48px 48px;"></div>

    <AppHeader />
    <AuthModal />

    <!-- Not logged in -->
    <div v-if="!auth.isLoggedIn" class="flex items-center justify-center min-h-[70vh]">
      <div class="text-center animate-fade-up">
        <div class="text-5xl mb-4">🔒</div>
        <h2 style="font-size: 1.5rem; color: var(--text-primary); margin-bottom: 0.75rem;">Sign in to view your profile</h2>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">Track your progress, scores, and CEO rank</p>
        <button class="btn-primary" @click="auth.openAuth('login')">Sign In →</button>
      </div>
    </div>

    <!-- Logged in -->
    <div v-else class="relative max-w-4xl mx-auto px-6 py-12">

      <!-- Profile header -->
      <div class="card p-6 mb-6 animate-fade-up" style="border-color: rgba(200,240,74,0.2);">
        <div class="flex items-center gap-5">
          <div class="w-16 h-16 rounded-full overflow-hidden flex-shrink-0" style="background: var(--bg-elevated); border: 2px solid var(--accent);">
            <img v-if="auth.avatarUrl" :src="auth.avatarUrl" class="w-full h-full object-cover" />
            <div v-else class="w-full h-full flex items-center justify-center text-2xl" style="color: var(--accent); font-family: var(--font-display); font-weight: 800;">
              {{ auth.displayName[0]?.toUpperCase() }}
            </div>
          </div>
          <div class="flex-1">
            <h1 style="font-size: 1.75rem; color: var(--text-primary);">{{ auth.displayName }}</h1>
            <p style="color: var(--text-muted); font-size: 0.875rem;">{{ auth.user?.email }}</p>
          </div>
          <div class="text-right">
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-1" style="background: var(--accent-dim); border: 1px solid rgba(200,240,74,0.3);">
              <span style="font-size: 1rem;">{{ rankEmoji }}</span>
              <span style="color: var(--accent); font-family: var(--font-display); font-weight: 700;">{{ auth.ceoRank }}</span>
            </div>
          </div>
        </div>

        <!-- Stats row -->
        <div class="grid grid-cols-3 gap-4 mt-6 pt-6" style="border-top: 1px solid var(--border);">
          <div class="text-center">
            <div style="font-size: 2rem; font-family: var(--font-display); font-weight: 800; color: var(--accent);">{{ auth.gamesPlayed }}</div>
            <div style="font-size: 0.78rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.08em; font-family: var(--font-display);">Games Played</div>
          </div>
          <div class="text-center">
            <div style="font-size: 2rem; font-family: var(--font-display); font-weight: 800; color: var(--accent);">{{ auth.bestScore }}</div>
            <div style="font-size: 0.78rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.08em; font-family: var(--font-display);">Best Score</div>
          </div>
          <div class="text-center">
            <div style="font-size: 2rem; font-family: var(--font-display); font-weight: 800; color: var(--accent);">{{ myRank ? `#${myRank}` : '—' }}</div>
            <div style="font-size: 0.78rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.08em; font-family: var(--font-display);">Global Rank</div>
          </div>
        </div>
      </div>

      <!-- Rank progression -->
      <div class="card p-6 mb-6 animate-fade-up stagger-1">
        <h3 style="font-size: 0.8rem; color: var(--text-muted); letter-spacing: 0.1em; text-transform: uppercase; font-family: var(--font-display); margin-bottom: 1.25rem;">🏆 CEO Rank Progression</h3>
        <div class="flex items-center gap-2">
          <div v-for="(rank, i) in ranks" :key="rank.label" class="flex items-center gap-2 flex-1">
            <div class="flex-1">
              <div class="flex items-center justify-between mb-1">
                <span style="font-size: 0.78rem;" :style="`color: ${rank.color}; font-family: var(--font-display);`">{{ rank.emoji }} {{ rank.label }}</span>
                <span style="font-size: 0.72rem; color: var(--text-muted);">{{ rank.threshold }}+</span>
              </div>
              <div class="stat-bar-bg">
                <div class="stat-bar-fill" :style="`width: ${getRankProgress(rank)}%; background: ${rank.color};`"></div>
              </div>
            </div>
            <div v-if="i < ranks.length - 1" style="color: var(--text-muted); font-size: 0.7rem; flex-shrink: 0;">→</div>
          </div>
        </div>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 1rem;">
          {{ rankMessage }}
        </p>
      </div>

      <!-- Game history -->
      <div class="card p-6 animate-fade-up stagger-2">
        <h3 style="font-size: 0.8rem; color: var(--text-muted); letter-spacing: 0.1em; text-transform: uppercase; font-family: var(--font-display); margin-bottom: 1.25rem;">📋 Recent Games</h3>

        <div v-if="loadingHistory" class="flex items-center gap-2 py-6" style="color: var(--text-muted);">
          <div class="spinner"></div> Loading history...
        </div>

        <div v-else-if="!history.length" class="py-6 text-center" style="color: var(--text-muted);">
          No games yet. <NuxtLink to="/" style="color: var(--accent);">Play your first game →</NuxtLink>
        </div>

        <div v-else class="flex flex-col gap-2">
          <div v-for="session in history" :key="session.id"
            class="flex items-center gap-4 px-4 py-3 rounded-xl"
            style="background: var(--bg-elevated);">
            <div class="text-xl flex-shrink-0">{{ scenarioEmoji(session.scenario_id) }}</div>
            <div class="flex-1 min-w-0">
              <div style="font-size: 0.875rem; color: var(--text-primary); font-weight: 500;">{{ session.scenario_name }}</div>
              <div style="font-size: 0.775rem; color: var(--text-muted);">
                {{ formatDate(session.completed_at) }} · {{ session.difficulty }}
              </div>
            </div>
            <div class="text-right flex-shrink-0">
              <div style="font-family: var(--font-display); font-weight: 700; font-size: 1.1rem;" :style="scoreColor(session.score)">{{ session.score }}</div>
              <div style="font-size: 0.72rem; color: var(--text-muted);">{{ session.market_share }}% share</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Play again CTA -->
      <div class="text-center mt-10 animate-fade-up stagger-3">
        <NuxtLink to="/"><button class="btn-primary">Play Again →</button></NuxtLink>
      </div>

    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '~/stores/authStore.js'
import { useGame } from '~/composables/useGame.js'
import { SCENARIOS } from '~/utils/prompts.js'

const auth = useAuthStore()
const { fetchMyHistory, fetchMyRank } = useGame()

const history = ref([])
const loadingHistory = ref(true)
const myRank = ref(null)

const ranks = [
  { label: 'Rookie',  emoji: '🌱', color: '#22c55e', threshold: 0  },
  { label: 'Manager', emoji: '💼', color: '#f59e0b', threshold: 45 },
  { label: 'CEO',     emoji: '🎯', color: '#ef4444', threshold: 65 },
  { label: 'Legend',  emoji: '👑', color: '#a855f7', threshold: 80 },
]

const rankEmoji = computed(() => ranks.find(r => r.label === auth.ceoRank)?.emoji || '🌱')

const getRankProgress = (rank) => {
  const score = auth.bestScore
  const idx = ranks.findIndex(r => r.label === rank.label)
  const next = ranks[idx + 1]
  if (!next) return score >= rank.threshold ? 100 : 0
  if (score < rank.threshold) return 0
  return Math.min(100, ((score - rank.threshold) / (next.threshold - rank.threshold)) * 100)
}

const rankMessage = computed(() => {
  const score = auth.bestScore
  const next = ranks.find(r => r.threshold > score)
  if (!next) return '👑 Maximum rank achieved. You are a Legend.'
  return `${next.threshold - score} more points to reach ${next.label}`
})

const scenarioEmoji = (id) => SCENARIOS.find(s => s.id === id)?.emoji || '🎮'

const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

const scoreColor = (score) => {
  if (score >= 80) return 'color: var(--success)'
  if (score >= 60) return 'color: var(--warning)'
  if (score >= 40) return 'color: var(--text-primary)'
  return 'color: var(--danger)'
}

onMounted(async () => {
  if (auth.isLoggedIn) {
    loadingHistory.value = true
    ;[history.value, myRank.value] = await Promise.all([fetchMyHistory(), fetchMyRank()])
    loadingHistory.value = false
  }
})
</script>
