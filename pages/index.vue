<template>
  <div class="min-h-screen" style="background: var(--bg);">
    <div class="fixed inset-0 pointer-events-none" style="background-image: linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px); background-size: 48px 48px;"></div>
    <div class="fixed pointer-events-none" style="top: -200px; left: 50%; transform: translateX(-50%); width: 600px; height: 400px; background: radial-gradient(ellipse, rgba(200,240,74,0.07) 0%, transparent 70%);"></div>

    <AppHeader />
    <AuthModal />

    <div class="relative max-w-5xl mx-auto px-6 py-12">

      <!-- Hero -->
      <div class="text-center mb-14 animate-fade-up">
        <div class="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full" style="background: var(--accent-dim); border: 1px solid rgba(200,240,74,0.3);">
          <span style="color: var(--accent); font-size: 0.78rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; font-family: var(--font-display);">AI Business Strategy Simulator</span>
        </div>
        <h1 style="font-size: clamp(2.8rem, 7vw, 5rem); color: var(--text-primary); margin-bottom: 1.25rem; line-height: 1.1;">
          Siege<br><span style="color: var(--accent);">Battles</span>
        </h1>
        <p style="color: var(--text-secondary); font-size: 1.1rem; max-width: 500px; margin: 0 auto; line-height: 1.7;">
          Make real CEO decisions. Watch AI simulate your market, your rivals, and your company's fate.
        </p>
        <div class="flex items-center justify-center gap-5 mt-6" style="color: var(--text-muted); font-size: 0.82rem;">
          <span>⏱ 15 min per game</span>
          <span style="color: var(--border-bright);">·</span>
          <span>🎯 6 strategic decisions</span>
          <span style="color: var(--border-bright);">·</span>
          <span>🤖 AI-powered rivals</span>
          <span style="color: var(--border-bright);">·</span>
          <span>🆓 Free to play</span>
        </div>
      </div>

      <!-- Guest notice -->
      <div v-if="!auth.isLoggedIn" class="mb-6 px-5 py-3 rounded-xl flex items-center gap-3 animate-fade-up" style="background: rgba(116,185,255,0.08); border: 1px solid rgba(116,185,255,0.2);">
        <span style="font-size: 1.1rem;">💡</span>
        <p style="font-size: 0.875rem; color: var(--info);">
          Playing as guest — scores won't be saved.
          <button @click="auth.openAuth('signup')" style="color: var(--accent); background: none; border: none; cursor: pointer; text-decoration: underline; margin-left: 4px;">Sign up free</button>
          to appear on the leaderboard.
        </p>
      </div>

      <!-- Difficulty -->
      <div class="mb-8 animate-fade-up stagger-1">
        <DifficultyPicker v-model="difficulty" />
      </div>

      <!-- Scenarios -->
      <h2 style="font-size: 0.78rem; color: var(--text-muted); letter-spacing: 0.1em; text-transform: uppercase; font-family: var(--font-display); margin-bottom: 1.25rem;">Choose Your Scenario</h2>

      <div class="grid gap-4 mb-12">
        <div
          v-for="(scenario, i) in SCENARIOS" :key="scenario.id"
          class="card cursor-pointer animate-fade-up"
          :class="`stagger-${Math.min(i+1, 5)}`"
          :style="selected === scenario.id ? 'border-color: var(--accent); background: var(--bg-elevated);' : ''"
          style="padding: 1.5rem 1.75rem;"
          @click="selected = scenario.id"
        >
          <div class="flex items-start gap-4">
            <div class="text-3xl flex-shrink-0 mt-0.5">{{ scenario.emoji }}</div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 flex-wrap mb-1.5">
                <h3 style="font-size: 1.1rem; color: var(--text-primary);">{{ scenario.title }}</h3>
                <span class="px-2.5 py-0.5 rounded-full text-xs"
                  :style="`color: ${scenario.difficultyColor}; background: ${scenario.difficultyColor}15; border: 1px solid ${scenario.difficultyColor}25; font-family: var(--font-display);`">
                  {{ scenario.difficulty }}
                </span>
              </div>
              <p style="color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 0.875rem; line-height: 1.6;">{{ scenario.description }}</p>
              <div class="flex items-center gap-3 flex-wrap">
                <div class="flex gap-1.5 flex-wrap">
                  <span v-for="tag in scenario.tags" :key="tag" class="px-2 py-0.5 rounded text-xs"
                    style="background: rgba(255,255,255,0.04); color: var(--text-muted); border: 1px solid var(--border);">{{ tag }}</span>
                </div>
                <div class="flex gap-3 ml-auto">
                  <div v-for="comp in scenario.competitors" :key="comp.name" class="flex items-center gap-1.5">
                    <div class="w-1.5 h-1.5 rounded-full" :style="`background: ${comp.color}`"></div>
                    <span style="font-size: 0.75rem; color: var(--text-muted);">{{ comp.name }}</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-1"
              :style="selected === scenario.id ? 'background: var(--accent);' : 'border: 2px solid var(--border-bright);'">
              <svg v-if="selected === scenario.id" width="10" height="10" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="#0a0a0f" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div class="text-center">
        <button class="btn-primary" style="font-size: 1rem; padding: 1rem 2.5rem;" :disabled="!selected" @click="startGame">
          Enter the Battlefield →
        </button>
        <p style="color: var(--text-muted); font-size: 0.78rem; margin-top: 0.875rem;">Powered by Gemini AI · Every decision has consequences</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { SCENARIOS } from '~/utils/prompts.js'
import { useGameStore } from '~/stores/gameStore.js'
import { useAuthStore } from '~/stores/authStore.js'

const game = useGameStore()
const auth = useAuthStore()

const selected = ref(null)
const difficulty = ref('manager')

onMounted(() => {})

const startGame = () => {
  if (!selected.value) return
  const scenario = SCENARIOS.find(s => s.id === selected.value)
  game.selectScenario(scenario, difficulty.value)
  navigateTo('/game')
}
</script>
