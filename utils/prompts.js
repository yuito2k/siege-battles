// ─── ALL SCENARIOS ───────────────────────────────────────────────────────────

export const SCENARIOS = [
  // ── ORIGINAL 3 ──────────────────────────────────────────
  {
    id: 'ecommerce',
    emoji: '🛒',
    title: 'E-Commerce Under Siege',
    subtitle: 'A funded giant is copying your playbook',
    difficulty: 'Beginner',
    difficultyColor: '#22c55e',
    description: 'You built ShopLocal into a $40M e-commerce brand loved by independent sellers. Last month, MarketKing — a VC-backed clone with $200M — launched with half your prices. Sellers are leaving. Sales dropped 18% last quarter.',
    tags: ['Pricing', 'Brand Strategy', 'Retention'],
    playerCompany: { name: 'ShopLocal', tagline: 'Marketplace for Independent Sellers', cash: 8, cashLabel: '$8M cash runway' },
    competitors: [
      { name: 'MarketKing', description: 'VC-backed giant, aggressive pricing', marketShare: 28, aggression: 'high', lastMove: 'Launched free seller tier', mood: '😤 Aggressive', color: '#ef4444' },
      { name: 'TradeNest', description: 'Old player, slow but trusted', marketShare: 22, aggression: 'low', lastMove: 'Running loyalty campaign', mood: '😐 Cautious', color: '#f59e0b' },
    ],
    initialStats: { revenue: 40, marketShare: 35, morale: 55, innovation: 45, reputation: 70 },
    context: `Industry: E-Commerce marketplace. You serve 12,000 independent sellers. MarketKing just raised $200M and is undercutting your fees by 50%. Your sellers are your biggest asset.`,
  },
  {
    id: 'fastfood',
    emoji: '🍔',
    title: 'Fast Food on Fire',
    subtitle: 'Costs up, customers leaving, staff unhappy',
    difficulty: 'Intermediate',
    difficultyColor: '#f59e0b',
    description: "You're CEO of BurgerRush, a 200-location fast food chain. Food costs are up 30%. Staff are demanding a 20% wage increase. A health-food startup called GreenBite is stealing your 18-35 demographic with viral TikTok marketing.",
    tags: ['Cost Management', 'Culture', 'Menu Innovation'],
    playerCompany: { name: 'BurgerRush', tagline: '200 Locations · Fast, Fresh, Affordable', cash: 22, cashLabel: '$22M operating budget' },
    competitors: [
      { name: 'GreenBite', description: 'Health-food disruptor, Gen Z darling', marketShare: 15, aggression: 'high', lastMove: 'Viral TikTok campaign #EatClean', mood: '🚀 Growing fast', color: '#22c55e' },
      { name: 'MegaBurger', description: 'Legacy giant, unlimited budget', marketShare: 42, aggression: 'medium', lastMove: 'Launched value menu reboot', mood: '😤 Defending turf', color: '#ef4444' },
    ],
    initialStats: { revenue: 85, marketShare: 28, morale: 40, innovation: 30, reputation: 60 },
    context: `Industry: Fast food / QSR. 200 locations, ~$85M annual revenue. Supply chain issues raised food costs 30%. Staff turnover at 45% annually. Gen Z shifting to health-conscious options.`,
  },
  {
    id: 'saas',
    emoji: '💻',
    title: 'SaaS Churn Crisis',
    subtitle: 'Customers are leaving and a giant just went free',
    difficulty: 'Advanced',
    difficultyColor: '#ef4444',
    description: "CloudDesk is your B2B project management SaaS with 8,000 paying customers. Monthly churn hit 15%. A tech giant just launched a competing product with a generous free tier. Your board wants results in 2 quarters.",
    tags: ['Churn', 'Product Strategy', 'Pricing'],
    playerCompany: { name: 'CloudDesk', tagline: 'Project Management for Growing Teams', cash: 5, cashLabel: '$5M runway · 8k customers' },
    competitors: [
      { name: 'WorkSuite Pro', description: 'Big Tech product, free tier launched', marketShare: 35, aggression: 'high', lastMove: 'Launched free tier for teams <10', mood: '💪 Dominating', color: '#6366f1' },
      { name: 'TaskFlow', description: 'Scrappy startup, strong community', marketShare: 18, aggression: 'medium', lastMove: 'Built plugin marketplace', mood: '🤝 Building ecosystem', color: '#8b5cf6' },
    ],
    initialStats: { revenue: 28, marketShare: 22, morale: 35, innovation: 60, reputation: 55 },
    context: `Industry: B2B SaaS, project management. $28M ARR, 8,000 customers, $350 ARPU. Churn at 15%/month. Big tech competitor launched free tier. Board pressure intense.`,
  },

  // ── NEW SCENARIOS ────────────────────────────────────────
  {
    id: 'startup_fundraising',
    emoji: '🚀',
    title: 'Startup on the Runway',
    subtitle: 'Survive 3 VC rounds or die trying',
    difficulty: 'Advanced',
    difficultyColor: '#ef4444',
    description: "Your fintech startup NovaPay has 8 months of runway left. You've built an MVP with 2,000 users but growth is flat. Three VCs are watching you closely. One competitor just raised $30M Series A. You need to raise or die.",
    tags: ['Fundraising', 'Growth', 'Investor Relations'],
    playerCompany: { name: 'NovaPay', tagline: 'Payments for the Underbanked', cash: 2, cashLabel: '$2M · 8 months runway' },
    competitors: [
      { name: 'FlashPay', description: 'Just raised $30M Series A', marketShare: 20, aggression: 'high', lastMove: 'Hired 40 engineers in 60 days', mood: '🔥 Hypergrowth', color: '#f59e0b' },
      { name: 'BankEasy', description: 'Legacy fintech, slow but trusted', marketShare: 35, aggression: 'low', lastMove: 'Partnered with 3 national banks', mood: '🏦 Consolidating', color: '#6366f1' },
    ],
    initialStats: { revenue: 4, marketShare: 8, morale: 65, innovation: 75, reputation: 45 },
    context: `Industry: Fintech / Mobile Payments. 2,000 active users, $4M ARR. 8 months runway. Competitor just raised $30M. VCs want to see 3x growth before investing.`,
  },
  {
    id: 'airline',
    emoji: '✈️',
    title: 'Airline Pricing War',
    subtitle: 'Fuel costs surge, rivals go ultra-low-cost',
    difficulty: 'Intermediate',
    difficultyColor: '#f59e0b',
    description: "You're CEO of SkyLine Air, a mid-size regional airline. Fuel costs just jumped 40% due to geopolitical tensions. A new ultra-low-cost carrier FlyZero launched routes on your top 5 corridors at 60% of your price. And a pilot strike is brewing.",
    tags: ['Pricing', 'Operations', 'Labor Relations'],
    playerCompany: { name: 'SkyLine Air', tagline: '42 Routes · Regional Excellence', cash: 30, cashLabel: '$30M reserve fund' },
    competitors: [
      { name: 'FlyZero', description: 'Ultra low-cost, no frills, growing fast', marketShare: 12, aggression: 'high', lastMove: 'Added 8 new routes at 60% lower price', mood: '⚡ Disrupting', color: '#22c55e' },
      { name: 'GlobalWings', description: 'Major airline, premium focus', marketShare: 45, aggression: 'medium', lastMove: 'Launched premium economy tier', mood: '🛫 Repositioning', color: '#6366f1' },
    ],
    initialStats: { revenue: 120, marketShare: 30, morale: 45, innovation: 35, reputation: 65 },
    context: `Industry: Regional Aviation. 42 routes, $120M revenue. Fuel costs up 40%. Ultra-low-cost competitor on your best routes. Pilot union in negotiations for 25% wage increase.`,
  },
  {
    id: 'hospital',
    emoji: '🏥',
    title: 'Hospital Budget Crisis',
    subtitle: 'Cut costs without cutting care quality',
    difficulty: 'Intermediate',
    difficultyColor: '#f59e0b',
    description: "You're the new CEO of CityMed Hospital. Government funding was cut 25%. A private hospital chain MediCorp is poaching your best doctors with 2x salaries. Patient wait times are rising and a scandal involving billing errors just hit the news.",
    tags: ['Healthcare', 'Budget', 'Staff Retention'],
    playerCompany: { name: 'CityMed Hospital', tagline: '800 Beds · Public Healthcare', cash: 12, cashLabel: '$12M emergency reserve' },
    competitors: [
      { name: 'MediCorp Private', description: 'Well-funded private chain, premium care', marketShare: 30, aggression: 'high', lastMove: 'Opened new wing, poaching senior doctors', mood: '💰 Expanding', color: '#ef4444' },
      { name: 'RegionalCare', description: 'Another public hospital, similar struggles', marketShare: 25, aggression: 'low', lastMove: 'Applied for government emergency grant', mood: '😰 Struggling', color: '#f59e0b' },
    ],
    initialStats: { revenue: 65, marketShare: 32, morale: 38, innovation: 40, reputation: 58 },
    context: `Industry: Healthcare / Hospital Management. 800-bed public hospital. Government funding cut 25%. Private competitor poaching staff. Billing scandal in local media. Patient satisfaction scores dropping.`,
  },
  {
    id: 'fintech_bank',
    emoji: '🏦',
    title: 'Fintech vs The Giants',
    subtitle: 'Disrupt traditional banking before they copy you',
    difficulty: 'Beginner',
    difficultyColor: '#22c55e',
    description: "Your neobank SwiftBank has 500,000 users and zero branches. Three traditional banks just launched their own digital products. A new regulation requires additional compliance costs. But you have one advantage — your NPS score is 3x better than any traditional bank.",
    tags: ['Regulation', 'Growth', 'Product'],
    playerCompany: { name: 'SwiftBank', tagline: 'Banking Without the Bank', cash: 15, cashLabel: '$15M · 500k users' },
    competitors: [
      { name: 'NationalBank Digital', description: 'Legacy bank, massive customer base', marketShare: 40, aggression: 'medium', lastMove: 'Launched "NB Mobile" with zero fees', mood: '😤 Catching up', color: '#6366f1' },
      { name: 'CryptoFirst', description: 'Web3 neobank, young audience', marketShare: 10, aggression: 'high', lastMove: 'Launched crypto yield accounts at 8%', mood: '🚀 Growing', color: '#f59e0b' },
    ],
    initialStats: { revenue: 18, marketShare: 15, morale: 72, innovation: 80, reputation: 75 },
    context: `Industry: Neobanking / Fintech. 500,000 users, $18M revenue. New compliance regulation adding $3M annual cost. Traditional banks launching digital products. Strong NPS of 72 vs industry average of 22.`,
  },
  {
    id: 'energy_esg',
    emoji: '⚡',
    title: 'Energy Giant vs Green Future',
    subtitle: 'Transition or defend your fossil fuel empire',
    difficulty: 'Advanced',
    difficultyColor: '#ef4444',
    description: "You're CEO of PowerCo, an energy company with 60% revenue from fossil fuels. New ESG regulations are tightening. Green energy startup SolarRise just got $500M in government subsidies. Your institutional investors are threatening to divest unless you commit to net-zero by 2035.",
    tags: ['ESG', 'Energy Transition', 'Investor Relations'],
    playerCompany: { name: 'PowerCo', tagline: 'Energy for 12 Million Homes', cash: 200, cashLabel: '$200M capex budget' },
    competitors: [
      { name: 'SolarRise', description: '$500M subsidized green energy startup', marketShare: 18, aggression: 'high', lastMove: 'Announced 50 new solar farms', mood: '🌱 Surging', color: '#22c55e' },
      { name: 'OilFirst Corp', description: 'Pure fossil fuel, fighting regulations', marketShare: 35, aggression: 'medium', lastMove: 'Lobbying against ESG regulations', mood: '🛢️ Resisting', color: '#f59e0b' },
    ],
    initialStats: { revenue: 450, marketShare: 28, morale: 50, innovation: 35, reputation: 42 },
    context: `Industry: Energy. 60% fossil fuels, 40% renewables. New ESG regulations. $500M subsidized competitor. Institutional investors threatening $2B divestment unless net-zero commitment made.`,
  },
]

// ─── DIFFICULTY CONFIG ────────────────────────────────────────────────────────

export const DIFFICULTIES = [
  { id: 'rookie',  label: 'Rookie',  emoji: '🌱', desc: 'Forgiving AI, learn the basics', color: '#22c55e' },
  { id: 'manager', label: 'Manager', emoji: '💼', desc: 'Balanced challenge, recommended', color: '#f59e0b' },
  { id: 'ceo',     label: 'CEO',     emoji: '🎯', desc: 'Aggressive rivals, volatile market', color: '#ef4444' },
  { id: 'legend',  label: 'Legend',  emoji: '👑', desc: 'Brutal. Rivals adapt to your moves.', color: '#a855f7' },
]

// ─── PROMPT BUILDERS ─────────────────────────────────────────────────────────

export function buildMovesPrompt(scenario, stats, turn, competitors, difficulty) {
  const difficultyContext = {
    rookie:  'Generate relatively safe, clear-cut strategic moves. Make trade-offs obvious.',
    manager: 'Generate realistic strategic moves with genuine trade-offs and uncertainty.',
    ceo:     'Generate complex, high-stakes moves. Some may backfire. Rivals are aggressive.',
    legend:  'Generate moves that require deep strategic thinking. Market is brutal and unforgiving.',
  }[difficulty] || 'Generate realistic strategic moves.'

  return `You are a business strategy game master. Generate exactly 5 strategic moves for a CEO.

DIFFICULTY: ${difficulty.toUpperCase()} — ${difficultyContext}

SCENARIO: ${scenario.title}
COMPANY: ${scenario.playerCompany.name} | Turn Q${turn}/6
${scenario.context}

CURRENT STATS:
Revenue: $${stats.revenue}M | Market Share: ${stats.marketShare}% | Morale: ${stats.morale}/100 | Innovation: ${stats.innovation}/100 | Reputation: ${stats.reputation}/100

COMPETITORS:
${competitors.map(c => `- ${c.name}: ${c.marketShare}% share, last move: "${c.lastMove}"`).join('\n')}

Generate 5 distinct, realistic strategic moves specific to this exact situation. Each should be concrete and actionable.

Respond ONLY with valid JSON, no markdown, no explanation:
{
  "moves": [
    {
      "id": "move_1",
      "title": "Short action title (max 6 words)",
      "description": "1-2 sentence explanation with trade-off",
      "risk": "low|medium|high",
      "upside": "What goes right (1 sentence)",
      "downside": "What goes wrong (1 sentence)"
    }
  ]
}`
}

export function buildSimulationPrompt(scenario, stats, decision, competitors, turn, history, difficulty) {
  const difficultyContext = {
    rookie:  'Be somewhat forgiving. Good decisions should have clear positive outcomes. Mistakes have mild consequences.',
    manager: 'Be realistic. Good decisions work but not perfectly. Bad decisions have real consequences.',
    ceo:     'Be challenging. Even good decisions have unexpected consequences. Competitors react aggressively.',
    legend:  'Be brutal and realistic. Competitors are highly intelligent and adaptive. Market is unforgiving. Mistakes cascade.',
  }[difficulty] || 'Be realistic.'

  const historyText = history.length > 0
    ? history.slice(-2).map(h => `Q${h.turn}: ${h.decision.focus} focus, ${h.decision.budget} budget, "${h.decision.strategicMove?.title}" → ${h.result.headline}`).join('\n')
    : 'First turn.'

  return `You are a business strategy simulator. Simulate this quarter realistically and educationally.

DIFFICULTY: ${difficulty.toUpperCase()} — ${difficultyContext}

SCENARIO: ${scenario.title}
${scenario.context}

COMPANY: ${scenario.playerCompany.name}
Revenue: $${stats.revenue}M | Market Share: ${stats.marketShare}% | Morale: ${stats.morale}/100 | Innovation: ${stats.innovation}/100 | Reputation: ${stats.reputation}/100

CEO DECISIONS THIS QUARTER (Q${turn}):
- Focus: ${decision.focus}
- Budget: ${decision.budget}
- Strategic Move: "${decision.strategicMove?.title}" — ${decision.strategicMove?.description}

COMPETITORS:
${competitors.map(c => `- ${c.name}: ${c.marketShare}% share, ${c.mood}, last: "${c.lastMove}"`).join('\n')}

HISTORY:
${historyText}

Simulate what happens this quarter. Be specific, narrative, and educational.

Respond ONLY with valid JSON, no markdown:
{
  "headline": "One punchy sentence summarizing the quarter (max 15 words)",
  "narrative": "3-4 sentences: what happened, why, what surprised you. Specific and educational.",
  "statChanges": {
    "revenue": <integer -15 to +20>,
    "marketShare": <integer -8 to +8>,
    "morale": <integer -15 to +15>,
    "innovation": <integer -10 to +10>,
    "reputation": <integer -10 to +10>
  },
  "competitorUpdates": [
    { "action": "What they did (1 sentence)", "marketShareChange": <integer -5 to +5>, "mood": "emoji + mood" },
    { "action": "What they did (1 sentence)", "marketShareChange": <integer -5 to +5>, "mood": "emoji + mood" }
  ],
  "marketEvent": {
    "title": "Event title",
    "description": "1-2 sentences about external market event",
    "impact": "How it affects your company"
  },
  "lessonLearned": "Key business insight from this quarter (1-2 sentences, educational)",
  "ceoTip": "Practical tip for next quarter (1-2 sentences)"
}`
}

export function buildDebriefPrompt(scenario, history, finalStats, score, difficulty) {
  const decisions = history.map(h =>
    `Q${h.turn}: ${h.decision.focus} focus | ${h.decision.budget} budget | "${h.decision.strategicMove?.title}" → ${h.result.headline} (market share: ${h.result.statChanges?.marketShare >= 0 ? '+' : ''}${h.result.statChanges?.marketShare}%)`
  ).join('\n')

  return `You are an expert business strategy coach. Analyze this CEO's performance and give a personalised debrief.

SCENARIO: ${scenario.title}
DIFFICULTY: ${difficulty}
FINAL SCORE: ${score}/100
FINAL STATS: Revenue $${finalStats.revenue}M | Market Share ${finalStats.marketShare}% | Morale ${finalStats.morale}/100 | Reputation ${finalStats.reputation}/100

DECISIONS MADE:
${decisions}

Give a personalised, honest, educational coaching debrief. Be specific about their patterns.

Respond ONLY with valid JSON, no markdown:
{
  "overallVerdict": "2-3 sentence honest assessment of their performance",
  "strengths": ["strength 1", "strength 2"],
  "weaknesses": ["weakness 1", "weakness 2"],
  "patterns": "1-2 sentences on recurring decision patterns you noticed",
  "keyMistake": "The single biggest mistake and what they should have done instead",
  "realWorldLesson": "A real-world business principle illustrated by their gameplay",
  "nextTimeAdvice": "Specific advice for if they play this scenario again"
}`
}
