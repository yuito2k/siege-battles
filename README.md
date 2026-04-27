# ⚔️ Siege Battles — AI Business Strategy Simulator

Make real CEO decisions. Watch AI simulate your market, rivals, and company fate.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up Supabase (free)
1. Go to [supabase.com](https://supabase.com) → Create new project
2. Go to **SQL Editor** → paste contents of `supabase-schema.sql` → Run
3. Go to **Authentication** → Providers → Enable **Google**
   - Add your Google OAuth credentials (console.cloud.google.com)
4. Copy your keys from **Settings → API**

### 3. Get Gemini API key (free)
1. Go to [aistudio.google.com](https://aistudio.google.com)
2. Click **Get API Key** → Create API Key

### 4. Configure environment
```bash
cp .env.example .env
# Fill in your keys
```

### 5. Run
```bash
npm run dev
# Open http://localhost:3000
```

---

## 🔑 Environment Variables

| Variable | Where to get it |
|---|---|
| `GEMINI_API_KEY` | aistudio.google.com |
| `SUPABASE_URL` | Supabase → Settings → API |
| `SUPABASE_ANON_KEY` | Supabase → Settings → API |
| `SUPABASE_SERVICE_KEY` | Supabase → Settings → API → service_role |

---

## 🎮 How to Play

1. Choose a scenario (8 available)
2. Pick your difficulty: Rookie / Manager / CEO / Legend
3. Each quarter: Focus + Budget + Strategic Move
4. AI simulates outcomes, competitor reactions, market events
5. Survive 6 quarters → get your CEO score + AI coaching report

---

## 📁 Structure

```
pages/
  index.vue          Scenario + difficulty selection
  game.vue           Main game loop
  results.vue        Score + AI debrief + feedback
  leaderboard.vue    Global + weekly leaderboard
  profile.vue        User stats + game history
  auth/callback.vue  OAuth redirect handler

components/
  AppHeader.vue      Navigation + auth state
  AuthModal.vue      Google OAuth + email login
  FeedbackModal.vue  Post-game feedback
  LeaderboardTable.vue Ranked scores table
  DifficultyPicker.vue Difficulty selector
  StatItem.vue       Stat display
  StatChange.vue     Stat with delta
  FocusOption.vue    Focus selector
  BudgetOption.vue   Budget selector
  MoveOption.vue     Strategic move card

stores/
  gameStore.js       Game state (Pinia)
  authStore.js       Auth state (Pinia)

composables/
  useGame.js         Save sessions, leaderboard, feedback, analytics

utils/
  prompts.js         8 scenarios + AI prompt builders
  supabase.js        Supabase client

server/api/
  simulate.post.js   Gemini AI calls
  leaderboard.get.js Leaderboard queries
  feedback.post.js   Save feedback
```

---

## 🗺️ Roadmap

- [x] Phase 1 — Training simulator with leaderboard + auth
- [ ] Phase 2 — Clone Mode (simulate your real business)
- [ ] Phase 3 — Multi-agent real-time simulation engine
