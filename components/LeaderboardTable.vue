<template>
  <div>
    <div v-if="loading" class="flex items-center justify-center py-12" style="color: var(--text-muted);">
      <div class="spinner mr-3"></div> Loading leaderboard...
    </div>

    <div v-else-if="!entries.length" class="text-center py-12" style="color: var(--text-muted);">
      No scores yet. Be the first to play!
    </div>

    <div v-else>
      <!-- Table header -->
      <div class="grid gap-3">
        <div class="grid px-4" style="grid-template-columns: 2.5rem 1fr 6rem 6rem 6rem; font-size: 0.75rem; color: var(--text-muted); letter-spacing: 0.08em; text-transform: uppercase; font-family: var(--font-display); padding-bottom: 0.5rem; border-bottom: 1px solid var(--border);">
          <span>#</span>
          <span>CEO</span>
          <span class="text-right">Scenario</span>
          <span class="text-right">Difficulty</span>
          <span class="text-right">Score</span>
        </div>

        <!-- Rows -->
        <div
          v-for="entry in entries" :key="entry.id"
          class="grid px-4 py-3 rounded-xl items-center"
          :style="isCurrentUser(entry) ? 'background: var(--accent-dim); border: 1px solid rgba(200,240,74,0.3);' : 'background: var(--bg-elevated);'"
          style="grid-template-columns: 2.5rem 1fr 6rem 6rem 6rem;"
        >
          <!-- Rank -->
          <div style="font-family: var(--font-display); font-weight: 700; font-size: 0.9rem;" :style="rankStyle(entry.rank)">
            {{ entry.rank <= 3 ? ['🥇','🥈','🥉'][entry.rank - 1] : `#${entry.rank}` }}
          </div>

          <!-- User -->
          <div class="flex items-center gap-2 min-w-0">
            <div class="w-7 h-7 rounded-full overflow-hidden flex-shrink-0" style="background: var(--bg-card); border: 1px solid var(--border);">
              <img v-if="entry.avatar_url" :src="entry.avatar_url" class="w-full h-full object-cover" />
              <div v-else class="w-full h-full flex items-center justify-center text-xs" style="color: var(--accent); font-family: var(--font-display);">
                {{ entry.username?.[0]?.toUpperCase() || '?' }}
              </div>
            </div>
            <div class="min-w-0">
              <div style="font-size: 0.875rem; font-weight: 500; color: var(--text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                {{ entry.username || 'Anonymous' }}
                <span v-if="isCurrentUser(entry)" style="color: var(--accent); font-size: 0.75rem;"> (you)</span>
              </div>
              <div style="font-size: 0.72rem; color: var(--text-muted);">{{ entry.ceo_rank }}</div>
            </div>
          </div>

          <!-- Scenario -->
          <div class="text-right" style="font-size: 0.78rem; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
            {{ entry.scenario_name }}
          </div>

          <!-- Difficulty -->
          <div class="text-right">
            <span style="font-size: 0.75rem; text-transform: capitalize;" :style="`color: ${diffColor(entry.difficulty)}`">
              {{ entry.difficulty }}
            </span>
          </div>

          <!-- Score -->
          <div class="text-right" style="font-family: var(--font-display); font-weight: 700; font-size: 1rem;" :style="isCurrentUser(entry) ? 'color: var(--accent)' : 'color: var(--text-primary)'">
            {{ entry.score }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '~/stores/authStore.js'
const auth = useAuthStore()

defineProps({
  entries: { type: Array, default: () => [] },
  loading: Boolean,
})

const isCurrentUser = (entry) => auth.isLoggedIn && entry.user_id === auth.user?.id

const rankStyle = (rank) => {
  if (rank === 1) return 'color: #ffd700;'
  if (rank === 2) return 'color: #c0c0c0;'
  if (rank === 3) return 'color: #cd7f32;'
  return 'color: var(--text-muted);'
}

const diffColor = (d) => ({ rookie: '#22c55e', manager: '#f59e0b', ceo: '#ef4444', legend: '#a855f7' }[d] || 'var(--text-muted)')
</script>
