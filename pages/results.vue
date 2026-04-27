<template>
  <div class="min-h-screen" style="background: var(--bg);">
    <div class="fixed inset-0 pointer-events-none" style="background-image: linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px); background-size: 48px 48px;"></div>
    <div class="fixed pointer-events-none" style="top: -100px; left: 50%; transform: translateX(-50%); width: 500px; height: 300px; background: radial-gradient(ellipse, rgba(200,240,74,0.09) 0%, transparent 70%);"></div>

    <AppHeader />
    <AuthModal />
    <FeedbackModal
      :show="showFeedback"
      :session-id="savedSessionId"
      :scenario-id="game.scenario?.id"
      @submitted="showFeedback = false"
      @skip="showFeedback = false"
    />

    <div v-if="game.scenario" class="relative max-w-4xl mx-auto px-6 py-12">

      <!-- Result header -->
      <div class="text-center mb-10 animate-fade-up">
        <div class="text-6xl mb-3">{{ gradeEmoji }}</div>
        <div class="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full" style="background: var(--accent-dim); border: 1px solid rgba(200,240,74,0.3);">
          <span style="color: var(--accent); font-size: 0.75rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; font-family: var(--font-display);">Game Over · {{ game.scenario.title }}</span>
        </div>
        <h1 style="font-size: clamp(2rem, 5vw, 3.5rem); color: var(--text-primary); margin-bottom: 0.875rem;">{{ gradeTitle }}</h1>
        <p style="color: var(--text-secondary); font-size: 1rem; max-width: 480px; margin: 0 auto;">{{ gradeSummary }}</p>

        <!-- Score + saved indicator -->
        <div class="flex items-center justify-center gap-4 mt-5">
          <div class="inline-flex items-center gap-3 px-5 py-3 rounded-2xl" style="background: var(--bg-elevated); border: 1px solid var(--border-bright);">
            <span style="font-size: 2.25rem; font-family: var(--font-display); font-weight: 800; color: var(--accent);">{{ game.playerScore }}</span>
            <div class="text-left">
              <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.08em; font-family: var(--font-display);">CEO Score</div>
              <div style="font-size: 0.8rem; color: var(--text-secondary);">{{ game.difficultyConfig.emoji }} {{ game.difficultyConfig.label }}</div>
            </div>
          </div>
          <div v-if="scoreSaved" class="flex items-center gap-2 px-3 py-1.5 rounded-full" style="background: rgba(81,207,102,0.1); border: 1px solid rgba(81,207,102,0.3);">
            <span style="color: var(--success); font-size: 0.8rem;">✓ Score saved to leaderboard</span>
          </div>
          <div v-else-if="!auth.isLoggedIn" class="flex items-center gap-2">
            <button @click="auth.openAuth('signup')" style="color: var(--accent); font-size: 0.82rem; background: none; border: none; cursor: pointer; text-decoration: underline;">
              Sign in to save score →
            </button>
          </div>
        </div>
      </div>

      <!-- Final stats -->
      <div class="card p-5 mb-5 animate-fade-up stagger-1">
        <h3 style="font-size: 0.78rem; color: var(--text-muted); letter-spacing: 0.1em; text-transform: uppercase; font-family: var(--font-display); margin-bottom: 1rem;">Final Company Position</h3>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
          <StatItem label="Revenue" :value="`$${game.stats.revenue}M`" />
          <StatItem label="Market Share" :value="`${game.stats.marketShare}%`" :bar="game.stats.marketShare" />
          <StatItem label="Morale" :value="`${game.stats.morale}/100`" :bar="game.stats.morale" />
          <StatItem label="Innovation" :value="`${game.stats.innovation}/100`" :bar="game.stats.innovation" />
          <StatItem label="Reputation" :value="`${game.stats.reputation}/100`" :bar="game.stats.reputation" />
        </div>
      </div>

      <!-- AI Debrief -->
      <div class="card p-5 mb-5 animate-fade-up stagger-2" style="border-color: rgba(200,240,74,0.2);">
        <div class="flex items-center justify-between mb-4">
          <h3 style="font-size: 0.78rem; color: var(--accent); letter-spacing: 0.1em; text-transform: uppercase; font-family: var(--font-display);">🤖 AI CEO Coaching Report</h3>
          <button v-if="!debrief && !loadingDebrief" class="btn-secondary" style="padding: 0.35rem 0.875rem; font-size: 0.78rem;" @click="loadDebrief">
            Generate Report
          </button>
        </div>

        <div v-if="loadingDebrief" class="flex items-center gap-2 py-4" style="color: var(--text-muted);">
          <div class="spinner"></div> Analysing your decisions...
        </div>

        <div v-else-if="debrief" class="flex flex-col gap-4">
          <p style="color: var(--text-secondary); font-size: 0.925rem; line-height: 1.75; padding-bottom: 1rem; border-bottom: 1px solid var(--border);">{{ debrief.overallVerdict }}</p>

          <div class="grid md:grid-cols-2 gap-4">
            <div>
              <div style="font-size: 0.72rem; color: var(--success); font-family: var(--font-display); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 0.5rem;">✓ Strengths</div>
              <ul class="flex flex-col gap-1.5">
                <li v-for="s in debrief.strengths" :key="s" style="font-size: 0.85rem; color: var(--text-secondary);">· {{ s }}</li>
              </ul>
            </div>
            <div>
              <div style="font-size: 0.72rem; color: var(--danger); font-family: var(--font-display); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 0.5rem;">✗ Weaknesses</div>
              <ul class="flex flex-col gap-1.5">
                <li v-for="w in debrief.weaknesses" :key="w" style="font-size: 0.85rem; color: var(--text-secondary);">· {{ w }}</li>
              </ul>
            </div>
          </div>

          <div class="card-elevated p-4">
            <div style="font-size: 0.72rem; color: var(--warning); font-family: var(--font-display); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 0.4rem;">⚠️ Key Mistake</div>
            <p style="font-size: 0.875rem; color: var(--text-secondary);">{{ debrief.keyMistake }}</p>
          </div>

          <div class="card-elevated p-4">
            <div style="font-size: 0.72rem; color: var(--info); font-family: var(--font-display); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 0.4rem;">🌍 Real-World Lesson</div>
            <p style="font-size: 0.875rem; color: var(--text-secondary);">{{ debrief.realWorldLesson }}</p>
          </div>

          <div class="card-elevated p-4">
            <div style="font-size: 0.72rem; color: var(--accent); font-family: var(--font-display); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 0.4rem;">🎯 Next Time</div>
            <p style="font-size: 0.875rem; color: var(--text-secondary);">{{ debrief.nextTimeAdvice }}</p>
          </div>
        </div>

        <div v-else style="color: var(--text-muted); font-size: 0.875rem;">
          Get personalised coaching feedback on your decisions
        </div>
      </div>

      <!-- Decision timeline -->
      <div class="card p-5 mb-5 animate-fade-up stagger-3">
        <h3 style="font-size: 0.78rem; color: var(--text-muted); letter-spacing: 0.1em; text-transform: uppercase; font-family: var(--font-display); margin-bottom: 1rem;">Decision Timeline</h3>
        <div class="flex flex-col gap-1">
          <div v-for="turn in game.history" :key="turn.turn" class="flex items-start gap-3 py-3" style="border-bottom: 1px solid var(--border);">
            <div class="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold" style="background: var(--bg-elevated); color: var(--accent); font-family: var(--font-display);">Q{{ turn.turn }}</div>
            <div class="flex-1 min-w-0">
              <div style="font-size: 0.875rem; color: var(--text-primary); font-weight: 500;">{{ turn.result.headline }}</div>
              <div style="font-size: 0.775rem; color: var(--text-muted);">{{ turn.decision.focus }} · {{ turn.decision.budget }} · "{{ turn.decision.strategicMove?.title }}"</div>
            </div>
            <div class="flex gap-2 flex-shrink-0 text-xs">
              <span :style="turn.result.statChanges.marketShare >= 0 ? 'color: var(--success)' : 'color: var(--danger)'">
                {{ turn.result.statChanges.marketShare >= 0 ? '+' : '' }}{{ turn.result.statChanges.marketShare }}% share
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex items-center gap-3 justify-center animate-fade-up stagger-4 flex-wrap">
        <button class="btn-primary" style="font-size: 0.95rem; padding: 0.875rem 2rem;" @click="playAgain">Play Again →</button>
        <NuxtLink to="/leaderboard"><button class="btn-secondary">🏆 Leaderboard</button></NuxtLink>
        <NuxtLink to="/"><button class="btn-secondary">Choose Scenario</button></NuxtLink>
      </div>
    </div>

    <div v-else class="flex items-center justify-center min-h-screen">
      <div class="text-center">
        <p style="color: var(--text-muted);">No game data found.</p>
        <button class="btn-primary mt-4" @click="navigateTo('/')">Go Home</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from '~/stores/gameStore.js'
import { useAuthStore } from '~/stores/authStore.js'
import { useGame } from '~/composables/useGame.js'
import { buildDebriefPrompt } from '~/utils/prompts.js'

const game = useGameStore()
const auth = useAuthStore()
const { saveSession, track } = useGame()

const scoreSaved = ref(false)
const savedSessionId = ref(null)
const showFeedback = ref(false)
const debrief = ref(null)
const loadingDebrief = ref(false)

const gradeEmoji = computed(() => {
  const s = game.playerScore
  if (s >= 80) return '🏆'
  if (s >= 60) return '📈'
  if (s >= 40) return '😅'
  return '📉'
})

const gradeTitle = computed(() => {
  const s = game.playerScore
  if (s >= 80) return 'Market Leader'
  if (s >= 60) return 'Solid Performance'
  if (s >= 40) return 'Survived — Barely'
  return 'The Board Fired You'
})

const gradeSummary = computed(() => {
  const s = game.playerScore
  if (s >= 80) return 'Outstanding leadership. You outmaneuvered competitors and built a resilient company.'
  if (s >= 60) return 'Good instincts. A few tough calls cost you, but you kept the company healthy.'
  if (s >= 40) return 'You made it through, but the company is bruised. Try a different strategy.'
  return 'Rough quarter after rough quarter. Learn from each decision and try again.'
})

const loadDebrief = async () => {
  loadingDebrief.value = true
  try {
    const prompt = buildDebriefPrompt(game.scenario, game.history, game.stats, game.playerScore, game.difficulty)
    const res = await $fetch('/api/simulate', { method: 'POST', body: { type: 'debrief', prompt } })
    if (res.success) debrief.value = res.data
  } catch (e) {
    console.error(e)
  } finally {
    loadingDebrief.value = false
  }
}

const playAgain = () => {
  if (game.scenario) {
    game.selectScenario(game.scenario, game.difficulty)
    navigateTo('/game')
  } else {
    navigateTo('/')
  }
}

onMounted(async () => {
  if (!game.scenario) return
  // Save score if logged in
  if (auth.isLoggedIn) {
    const session = await saveSession(game)
    if (session) {
      scoreSaved.value = true
      savedSessionId.value = session.id
      // Show feedback modal after 1.5s
      setTimeout(() => { showFeedback.value = true }, 1500)
    }
  }

  await track('game_finished', { scenario: game.scenario.id, score: game.playerScore, difficulty: game.difficulty })

  // Auto-load debrief
  await loadDebrief()
})
</script>
