<template>
  <div class="min-h-screen" style="background: var(--bg);">
    <div class="fixed inset-0 pointer-events-none" style="background-image: linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px); background-size: 48px 48px;"></div>

    <!-- BRIEFING -->
    <div v-if="game.phase === 'briefing'" class="relative max-w-4xl mx-auto px-6 py-12 animate-fade-up">
      <div class="flex items-center justify-between mb-8">
        <button class="btn-secondary" @click="navigateTo('/')">← Back</button>
        <div class="flex items-center gap-2 px-3 py-1.5 rounded-full"
          :style="`background: ${game.difficultyConfig.color}15; border: 1px solid ${game.difficultyConfig.color}30; color: ${game.difficultyConfig.color}; font-family: var(--font-display); font-size: 0.8rem; font-weight: 700;`">
          {{ game.difficultyConfig.emoji }} {{ game.difficultyConfig.label }}
        </div>
      </div>

      <div class="mb-8">
        <div class="text-5xl mb-3">{{ game.scenario?.emoji }}</div>
        <h1 style="font-size: 2.25rem; color: var(--text-primary); margin-bottom: 0.75rem;">{{ game.scenario?.title }}</h1>
        <p style="color: var(--text-secondary); font-size: 1rem; max-width: 600px; line-height: 1.7;">{{ game.scenario?.description }}</p>
      </div>

      <div class="grid md:grid-cols-3 gap-4 mb-8">
        <div class="card-elevated p-5" style="border-color: rgba(200,240,74,0.25);">
          <div style="font-size: 0.72rem; color: var(--accent); font-family: var(--font-display); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 0.75rem;">You</div>
          <div style="font-size: 1.2rem; font-family: var(--font-display); font-weight: 700; color: var(--text-primary);">{{ game.company?.name }}</div>
          <div style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 0.75rem;">{{ game.company?.tagline }}</div>
          <div style="font-size: 0.875rem; color: var(--accent);">{{ game.company?.cashLabel }}</div>
        </div>
        <div v-for="comp in game.competitors" :key="comp.name" class="card-elevated p-5">
          <div style="font-size: 0.72rem; color: var(--danger); font-family: var(--font-display); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 0.75rem;">Rival</div>
          <div style="font-size: 1.1rem; font-family: var(--font-display); font-weight: 700; color: var(--text-primary);">{{ comp.name }}</div>
          <div style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 0.75rem;">{{ comp.description }}</div>
          <div style="font-size: 0.82rem; color: var(--text-secondary);">{{ comp.marketShare }}% market share</div>
        </div>
      </div>

      <div class="card p-5 mb-8">
        <h3 style="font-size: 0.78rem; color: var(--text-muted); letter-spacing: 0.1em; text-transform: uppercase; font-family: var(--font-display); margin-bottom: 1rem;">Starting Position</h3>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
          <StatItem label="Revenue" :value="`$${game.stats.revenue}M`" />
          <StatItem label="Market Share" :value="`${game.stats.marketShare}%`" :bar="game.stats.marketShare" />
          <StatItem label="Morale" :value="`${game.stats.morale}/100`" :bar="game.stats.morale" />
          <StatItem label="Innovation" :value="`${game.stats.innovation}/100`" :bar="game.stats.innovation" />
          <StatItem label="Reputation" :value="`${game.stats.reputation}/100`" :bar="game.stats.reputation" />
        </div>
      </div>

      <div class="flex items-center gap-4">
        <button class="btn-primary" style="font-size: 1rem; padding: 1rem 2.5rem;" @click="game.startGame()">Begin Q1 →</button>
        <p style="color: var(--text-muted); font-size: 0.82rem;">6 quarters · 3 decisions per quarter</p>
      </div>
    </div>

    <!-- DECISION -->
    <div v-else-if="game.phase === 'decision'" class="relative">
      <div class="sticky top-0 z-10 px-6 py-3 flex items-center justify-between" style="background: rgba(10,10,15,0.92); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border);">
        <div class="flex items-center gap-3">
          <span style="font-family: var(--font-display); font-weight: 700; color: var(--text-primary);">{{ game.company?.name }}</span>
          <span class="px-2.5 py-1 rounded-full text-xs" style="background: var(--accent-dim); color: var(--accent); font-family: var(--font-display); font-weight: 700;">{{ game.turnProgress }}</span>
          <span class="px-2.5 py-1 rounded-full text-xs" :style="`background: ${game.difficultyConfig.color}15; color: ${game.difficultyConfig.color}; font-family: var(--font-display);`">
            {{ game.difficultyConfig.emoji }} {{ game.difficultyConfig.label }}
          </span>
        </div>
        <div class="flex items-center gap-5 text-xs" style="color: var(--text-muted);">
          <span>💰 ${{ game.stats.revenue }}M</span>
          <span>📊 {{ game.stats.marketShare }}%</span>
          <span>⭐ {{ game.stats.morale }}</span>
        </div>
      </div>

      <div style="height: 2px; background: var(--border);">
        <div style="height: 100%; background: var(--accent); transition: width 0.5s ease;" :style="`width: ${((game.turn - 1) / game.maxTurns) * 100}%;`"></div>
      </div>

      <div class="max-w-5xl mx-auto px-6 py-8">
        <div class="mb-6 animate-fade-up">
          <p style="color: var(--text-muted); font-size: 0.78rem; letter-spacing: 0.1em; text-transform: uppercase; font-family: var(--font-display); margin-bottom: 0.4rem;">Quarter {{ game.turn }} of {{ game.maxTurns }}</p>
          <h2 style="font-size: 1.75rem; color: var(--text-primary);">What's your move, CEO?</h2>
        </div>

        <!-- Error banner -->
        <div v-if="simulationError" class="mb-4 px-4 py-3 rounded-xl flex items-center gap-3" style="background: rgba(255,77,106,0.1); border: 1px solid rgba(255,77,106,0.3);">
          <span style="color: var(--danger); font-size: 0.875rem;">⚠️ {{ simulationError }}</span>
          <button @click="simulationError = ''" style="margin-left: auto; color: var(--danger); background: none; border: none; cursor: pointer; font-size: 1.1rem;">×</button>
        </div>

        <div class="grid md:grid-cols-3 gap-5">
          <!-- Focus -->
          <div class="card p-5 animate-fade-up stagger-1">
            <div class="flex items-center gap-2 mb-3">
              <div class="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                :style="game.currentDecision.focus ? 'background: var(--accent); color: #0a0a0f;' : 'background: var(--bg-elevated); color: var(--text-muted);'">1</div>
              <span style="font-family: var(--font-display); font-size: 0.78rem; color: var(--text-muted); letter-spacing: 0.06em; text-transform: uppercase;">Strategic Focus</span>
            </div>
            <div class="flex flex-col gap-2">
              <FocusOption v-for="f in focusOptions" :key="f.id" :option="f"
                :selected="game.currentDecision.focus === f.id"
                :disabled="game.isSimulating"
                @click="!game.isSimulating && game.setFocus(f.id)" />
            </div>
          </div>

          <!-- Budget -->
          <div class="card p-5 animate-fade-up stagger-2">
            <div class="flex items-center gap-2 mb-3">
              <div class="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                :style="game.currentDecision.budget ? 'background: var(--accent); color: #0a0a0f;' : 'background: var(--bg-elevated); color: var(--text-muted);'">2</div>
              <span style="font-family: var(--font-display); font-size: 0.78rem; color: var(--text-muted); letter-spacing: 0.06em; text-transform: uppercase;">Budget Priority</span>
            </div>
            <div class="flex flex-col gap-2">
              <BudgetOption v-for="b in budgetOptions" :key="b.id" :option="b"
                :selected="game.currentDecision.budget === b.id"
                :disabled="game.isSimulating"
                @click="!game.isSimulating && game.setBudget(b.id)" />
            </div>
          </div>

          <!-- Strategic Move -->
          <div class="card p-5 animate-fade-up stagger-3">
            <div class="flex items-center gap-2 mb-3">
              <div class="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                :style="game.currentDecision.strategicMove ? 'background: var(--accent); color: #0a0a0f;' : 'background: var(--bg-elevated); color: var(--text-muted);'">3</div>
              <span style="font-family: var(--font-display); font-size: 0.78rem; color: var(--text-muted); letter-spacing: 0.06em; text-transform: uppercase;">Strategic Move</span>
            </div>

            <div v-if="loadingMoves" class="flex items-center gap-2 py-6" style="color: var(--text-muted);">
              <div class="spinner"></div>
              <span style="font-size: 0.82rem;">Generating options...</span>
            </div>
            <div v-else-if="!game.currentDecision.focus || !game.currentDecision.budget" class="py-6" style="color: var(--text-muted); font-size: 0.85rem;">
              Complete steps 1 & 2 first
            </div>
            <div v-else-if="game.availableMoves.length" class="flex flex-col gap-2">
              <MoveOption v-for="move in game.availableMoves" :key="move.id" :move="move"
                :selected="game.currentDecision.strategicMove?.id === move.id"
                :disabled="game.isSimulating"
                @click="!game.isSimulating && game.setStrategicMove(move)" />
            </div>
            <div v-else-if="game.currentDecision.focus && game.currentDecision.budget && !loadingMoves" class="py-4">
              <p style="color: var(--danger); font-size: 0.82rem;">Failed to load moves.
                <button @click="loadMoves" style="color: var(--accent); background: none; border: none; cursor: pointer; text-decoration: underline;">Retry</button>
              </p>
            </div>
          </div>
        </div>

        <!-- Run quarter -->
        <div class="mt-6 flex items-center gap-4 animate-fade-up stagger-4">
          <button class="btn-primary" style="font-size: 1rem; padding: 0.875rem 2rem;"
            :disabled="!game.isDecisionComplete || game.isSimulating"
            @click="runSimulation">
            <div v-if="game.isSimulating" class="spinner" style="width:15px;height:15px;border-color:rgba(0,0,0,0.2);border-top-color:#0a0a0f;"></div>
            <span>{{ game.isSimulating ? 'Simulating quarter...' : 'Run Quarter →' }}</span>
          </button>
          <p style="color: var(--text-muted); font-size: 0.82rem;">
            {{ statusText }}
          </p>
        </div>

        <!-- Competitor intel -->
        <div class="mt-8 pt-6" style="border-top: 1px solid var(--border);">
          <p style="font-size: 0.75rem; color: var(--text-muted); letter-spacing: 0.1em; text-transform: uppercase; font-family: var(--font-display); margin-bottom: 0.875rem;">Competitor Intel</p>
          <div class="grid md:grid-cols-2 gap-3">
            <div v-for="comp in game.competitors" :key="comp.name" class="card-elevated px-4 py-3 flex items-center gap-3">
              <div class="w-2.5 h-2.5 rounded-full flex-shrink-0" :style="`background: ${comp.color}`"></div>
              <div class="flex-1 min-w-0">
                <div style="font-size: 0.875rem; font-weight: 600; color: var(--text-primary); font-family: var(--font-display);">{{ comp.name }}</div>
                <div style="font-size: 0.775rem; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">{{ comp.lastMove }}</div>
              </div>
              <div class="text-right flex-shrink-0">
                <div style="font-size: 0.875rem; font-family: var(--font-display); font-weight: 700; color: var(--text-primary);">{{ comp.marketShare }}%</div>
                <div style="font-size: 0.7rem; color: var(--text-muted);">share</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- SUMMARY -->
    <div v-else-if="game.phase === 'summary'" class="relative max-w-4xl mx-auto px-6 py-12 animate-fade-up">
      <div class="flex items-center justify-between mb-6">
        <div>
          <p style="color: var(--text-muted); font-size: 0.78rem; letter-spacing: 0.1em; text-transform: uppercase; font-family: var(--font-display);">Q{{ game.turn - 1 }} Results</p>
          <h2 style="font-size: 1.75rem; color: var(--text-primary); margin-top: 0.25rem;">{{ game.currentResult?.headline }}</h2>
        </div>
        <span class="px-3 py-1 rounded-full text-sm" style="background: var(--accent-dim); color: var(--accent); font-family: var(--font-display); font-weight: 700;">{{ game.turnProgress }}</span>
      </div>

      <div class="card p-5 mb-5" style="border-color: rgba(200,240,74,0.15);">
        <p style="color: var(--text-secondary); font-size: 0.975rem; line-height: 1.8;">{{ game.currentResult?.narrative }}</p>
      </div>

      <div class="card p-5 mb-5">
        <h3 style="font-size: 0.78rem; color: var(--text-muted); letter-spacing: 0.1em; text-transform: uppercase; font-family: var(--font-display); margin-bottom: 1rem;">Company Performance</h3>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
          <StatChange label="Revenue" :value="game.stats.revenue" unit="$M" :change="game.currentResult?.statChanges?.revenue" />
          <StatChange label="Market Share" :value="game.stats.marketShare" unit="%" :change="game.currentResult?.statChanges?.marketShare" />
          <StatChange label="Morale" :value="game.stats.morale" unit="" :change="game.currentResult?.statChanges?.morale" :isBar="true" />
          <StatChange label="Innovation" :value="game.stats.innovation" unit="" :change="game.currentResult?.statChanges?.innovation" :isBar="true" />
          <StatChange label="Reputation" :value="game.stats.reputation" unit="" :change="game.currentResult?.statChanges?.reputation" :isBar="true" />
        </div>
      </div>

      <div class="grid md:grid-cols-2 gap-5 mb-5">
        <div class="card p-5">
          <h3 style="font-size: 0.78rem; color: var(--text-muted); letter-spacing: 0.1em; text-transform: uppercase; font-family: var(--font-display); margin-bottom: 0.875rem;">Competitor Reactions</h3>
          <div class="flex flex-col gap-4">
            <div v-for="(update, i) in game.currentResult?.competitorUpdates" :key="i" class="flex items-start gap-3">
              <div class="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" :style="`background: ${game.competitors[i]?.color}`"></div>
              <div>
                <div style="font-size: 0.875rem; font-weight: 600; font-family: var(--font-display); color: var(--text-primary);">{{ game.competitors[i]?.name }} <span style="font-weight: 400;">{{ update.mood }}</span></div>
                <div style="font-size: 0.82rem; color: var(--text-secondary); margin-top: 0.15rem;">{{ update.action }}</div>
                <div style="font-size: 0.775rem; margin-top: 0.25rem;" :style="update.marketShareChange > 0 ? 'color: var(--danger)' : 'color: var(--success)'">
                  {{ update.marketShareChange > 0 ? '+' : '' }}{{ update.marketShareChange }}% share
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="card p-5" style="border-color: rgba(255,169,77,0.2);">
          <h3 style="font-size: 0.78rem; color: var(--warning); letter-spacing: 0.1em; text-transform: uppercase; font-family: var(--font-display); margin-bottom: 0.875rem;">⚡ Market Event</h3>
          <div style="font-size: 1rem; font-weight: 700; font-family: var(--font-display); color: var(--text-primary); margin-bottom: 0.4rem;">{{ game.currentResult?.marketEvent?.title }}</div>
          <p style="font-size: 0.82rem; color: var(--text-secondary); margin-bottom: 0.6rem; line-height: 1.6;">{{ game.currentResult?.marketEvent?.description }}</p>
          <p style="font-size: 0.82rem; color: var(--warning);">{{ game.currentResult?.marketEvent?.impact }}</p>
        </div>
      </div>

      <div class="grid md:grid-cols-2 gap-5 mb-8">
        <div class="card-elevated p-5">
          <div style="font-size: 0.72rem; color: var(--accent); font-family: var(--font-display); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 0.6rem;">💡 Business Lesson</div>
          <p style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.65;">{{ game.currentResult?.lessonLearned }}</p>
        </div>
        <div class="card-elevated p-5">
          <div style="font-size: 0.72rem; color: var(--info); font-family: var(--font-display); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 0.6rem;">🎯 CEO Tip</div>
          <p style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.65;">{{ game.currentResult?.ceoTip }}</p>
        </div>
      </div>

      <button class="btn-primary" style="font-size: 1rem; padding: 1rem 2.25rem;" @click="game.nextTurn()">
        {{ game.turn <= game.maxTurns ? `Start Q${game.turn} →` : 'See Final Results →' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from '~/stores/gameStore.js'
import { useAuthStore } from '~/stores/authStore.js'
import { useGame } from '~/composables/useGame.js'
import { buildMovesPrompt, buildSimulationPrompt } from '~/utils/prompts.js'

const game = useGameStore()
const auth = useAuthStore()
const { track } = useGame()

// Local error state — not stored in Pinia so it resets each turn
const simulationError = ref('')

onMounted(async () => {
  if (!game.scenario) return navigateTo('/')
  // Reset simulating flag in case it was left true from a previous crash
  game.setSimulating(false)
  await track('game_started', { scenario: game.scenario.id, difficulty: game.difficulty })
})

watch(() => game.phase, (phase) => {
  if (phase === 'results') navigateTo('/results')
})

const statusText = computed(() => {
  if (game.isSimulating) return 'AI is thinking...'
  if (!game.currentDecision.focus) return '① Choose your focus'
  if (!game.currentDecision.budget) return '② Choose budget priority'
  if (!game.currentDecision.strategicMove) return '③ Choose your strategic move'
  return '✓ Ready — run the quarter!'
})

const focusOptions = [
  { id: 'growth',     emoji: '📈', label: 'Growth',     desc: 'Expand fast, acquire customers' },
  { id: 'defense',    emoji: '🛡️', label: 'Defense',    desc: 'Protect what you have' },
  { id: 'innovation', emoji: '💡', label: 'Innovation', desc: 'Build something new' },
]

const budgetOptions = [
  { id: 'marketing',  emoji: '📣', label: 'Marketing',  desc: 'Brand & customer acquisition' },
  { id: 'product',    emoji: '🔧', label: 'Product',    desc: 'Features & quality' },
  { id: 'operations', emoji: '⚙️', label: 'Operations', desc: 'Efficiency & cost cuts' },
]

const loadingMoves = ref(false)

const loadMoves = async () => {
  if (!game.currentDecision.focus || !game.currentDecision.budget) return
  loadingMoves.value = true
  game.setAvailableMoves([])
  try {
    const prompt = buildMovesPrompt(game.scenario, game.stats, game.turn, game.competitors, game.difficulty)
    const res = await $fetch('/api/simulate', { method: 'POST', body: { type: 'moves', prompt } })
    if (res.success && res.data?.moves) {
      game.setAvailableMoves(res.data.moves)
    } else {
      console.warn('[loadMoves] Unexpected response:', res)
    }
  } catch (e) {
    console.error('[loadMoves] Error:', e)
  } finally {
    loadingMoves.value = false
  }
}

watch([() => game.currentDecision.focus, () => game.currentDecision.budget], ([f, b]) => {
  if (f && b && !game.availableMoves.length) loadMoves()
})

const runSimulation = async () => {
  if (!game.isDecisionComplete || game.isSimulating) return
  simulationError.value = ''
  game.setSimulating(true)

  try {
    const prompt = buildSimulationPrompt(
      game.scenario, game.stats, game.currentDecision,
      game.competitors, game.turn, game.history, game.difficulty
    )
    const res = await $fetch('/api/simulate', { method: 'POST', body: { type: 'simulation', prompt } })

    if (res?.success && res?.data) {
      game.applyResult(res.data)
      await track('turn_completed', { scenario: game.scenario.id, turn: game.turn - 1 })
    } else {
      throw new Error('Invalid response from simulation API')
    }
  } catch (e) {
    console.error('[runSimulation] Error:', e)
    simulationError.value = 'Simulation failed — please try again.'
    // IMPORTANT: reset so button becomes clickable again
    game.setSimulating(false)
  }
  // Note: setSimulating(false) NOT in finally — applyResult changes the phase
  // and the decision panel unmounts, so we only reset on error
}
</script>
