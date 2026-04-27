import { defineStore } from 'pinia'

export const useGameStore = defineStore('game', {
  state: () => ({
    scenario: null,
    company: null,
    competitors: [],
    turn: 1,
    maxTurns: 6,
    phase: 'scenario',
    difficulty: 'manager',

    stats: {
      revenue: 0,
      marketShare: 0,
      morale: 0,
      innovation: 0,
      reputation: 0,
    },

    currentDecision: {
      focus: null,
      budget: null,
      strategicMove: null,
    },

    history: [],
    currentResult: null,
    availableMoves: [],
    isSimulating: false,  // Always reset on turn start and game start
    error: null,
    savedSessionId: null,
  }),

  getters: {
    isDecisionComplete: (state) =>
      !!state.currentDecision.focus &&
      !!state.currentDecision.budget &&
      !!state.currentDecision.strategicMove,

    isGameOver: (state) => state.turn > state.maxTurns,

    playerScore: (state) => {
      const s = state.stats
      const base = Math.round(
        (s.marketShare * 0.4) +
        (s.revenue / 100 * 0.3) +
        (s.reputation * 0.2) +
        (s.morale * 0.1)
      )
      const multipliers = { rookie: 0.8, manager: 1.0, ceo: 1.2, legend: 1.5 }
      return Math.round(base * (multipliers[state.difficulty] || 1.0))
    },

    turnProgress: (state) => `Q${state.turn} / Q${state.maxTurns}`,

    difficultyConfig: (state) => ({
      rookie:  { label: 'Rookie',  emoji: '🌱', aiAggression: 0.5, color: '#22c55e' },
      manager: { label: 'Manager', emoji: '💼', aiAggression: 1.0, color: '#f59e0b' },
      ceo:     { label: 'CEO',     emoji: '🎯', aiAggression: 1.4, color: '#ef4444' },
      legend:  { label: 'Legend',  emoji: '👑', aiAggression: 2.0, color: '#a855f7' },
    }[state.difficulty] || { label: 'Manager', emoji: '💼', color: '#f59e0b' }),
  },

  actions: {
    selectScenario(scenario, difficulty = 'manager') {
      this.scenario = scenario
      this.difficulty = difficulty
      this.company = { ...scenario.playerCompany }
      this.competitors = scenario.competitors.map(c => ({ ...c }))
      this.stats = { ...scenario.initialStats }
      this.phase = 'briefing'
      this.turn = 1
      this.history = []
      this.currentResult = null
      this.availableMoves = []
      this.isSimulating = false   // ← reset
      this.error = null
      this.savedSessionId = null
    },

    startGame() {
      this.phase = 'decision'
      this.isSimulating = false   // ← reset
      this.currentDecision = { focus: null, budget: null, strategicMove: null }
    },

    setFocus(focus) { this.currentDecision.focus = focus },
    setBudget(budget) { this.currentDecision.budget = budget },
    setStrategicMove(move) { this.currentDecision.strategicMove = move },
    setAvailableMoves(moves) { this.availableMoves = moves },

    setSimulating(val) {
      this.isSimulating = val
    },

    setError(err) { this.error = err },
    setSavedSessionId(id) { this.savedSessionId = id },

    applyResult(result) {
      const clamp = (v) => Math.max(0, Math.min(100, v))
      const diff = { rookie: 0.6, manager: 1.0, ceo: 1.3, legend: 1.8 }[this.difficulty] || 1.0
      const scale = (v) => v < 0 ? Math.round(v * diff) : v

      this.stats.revenue      = Math.max(0, this.stats.revenue + scale(result.statChanges?.revenue || 0))
      this.stats.marketShare  = clamp(this.stats.marketShare  + scale(result.statChanges?.marketShare || 0))
      this.stats.morale       = clamp(this.stats.morale       + scale(result.statChanges?.morale || 0))
      this.stats.innovation   = clamp(this.stats.innovation   + scale(result.statChanges?.innovation || 0))
      this.stats.reputation   = clamp(this.stats.reputation   + scale(result.statChanges?.reputation || 0))

      if (result.competitorUpdates) {
        result.competitorUpdates.forEach((update, i) => {
          if (this.competitors[i]) {
            this.competitors[i].marketShare = clamp(
              (this.competitors[i].marketShare || 30) + (update.marketShareChange || 0)
            )
            this.competitors[i].lastMove = update.action
            this.competitors[i].mood = update.mood
          }
        })
      }

      this.history.push({
        turn: this.turn,
        decision: { ...this.currentDecision },
        result,
        statsSnapshot: { ...this.stats },
      })

      this.currentResult = result
      this.isSimulating = false   // ← always reset after result applied
      this.turn += 1
      this.phase = this.turn > this.maxTurns ? 'results' : 'summary'
    },

    nextTurn() {
      this.phase = 'decision'
      this.isSimulating = false   // ← reset for new turn
      this.currentDecision = { focus: null, budget: null, strategicMove: null }
      this.currentResult = null
      this.availableMoves = []
      this.error = null
    },

    resetGame() { this.$reset() },
  },
})
