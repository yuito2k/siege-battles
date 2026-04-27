import { useSupabase } from '~/utils/supabase.js'
import { useAuthStore } from '~/stores/authStore.js'

export function useGame() {
  const supabase = useSupabase()
  const auth = useAuthStore()

  async function saveSession(gameStore) {
    if (!auth.isLoggedIn) return null

    try {
      // 1. Insert game session
      const { data: session, error: sessionError } = await supabase
        .from('game_sessions')
        .insert({
          user_id: auth.user.id,
          scenario_id: gameStore.scenario.id,
          scenario_name: gameStore.scenario.title,
          difficulty: gameStore.difficulty || 'manager',
          score: gameStore.playerScore,
          market_share: gameStore.stats.marketShare,
          revenue: gameStore.stats.revenue,
          morale: gameStore.stats.morale,
          turns_data: gameStore.history,
        })
        .select()
        .single()

      if (sessionError) {
        console.error('[saveSession] Insert error:', sessionError)
        throw sessionError
      }

      // 2. Update profile — try RPC first, fallback to direct upsert
      const newGamesPlayed = (auth.profile?.games_played || 0) + 1
      const newBestScore = Math.max(auth.profile?.best_score || 0, gameStore.playerScore)
      const newRank = newBestScore >= 80 ? 'Legend'
        : newBestScore >= 65 ? 'CEO'
        : newBestScore >= 45 ? 'Manager'
        : 'Rookie'

      // Try RPC
      const { error: rpcError } = await supabase.rpc('update_profile_after_game', {
        p_user_id: auth.user.id,
        p_score: gameStore.playerScore,
      })

      if (rpcError) {
        console.warn('[saveSession] RPC failed, using direct update:', rpcError)
        // Fallback: direct profile update
        const { error: updateError } = await supabase
          .from('profiles')
          .upsert({
            id: auth.user.id,
            games_played: newGamesPlayed,
            best_score: newBestScore,
            ceo_rank: newRank,
            updated_at: new Date().toISOString(),
          }, { onConflict: 'id' })

        if (updateError) {
          console.error('[saveSession] Direct update also failed:', updateError)
        }
      }

      // 3. Refresh local profile state
      await auth.fetchProfile()

      console.log('[saveSession] Saved successfully. Score:', gameStore.playerScore)
      return session

    } catch (err) {
      console.error('[saveSession] Fatal error:', err)
      return null
    }
  }

  async function submitFeedback({ sessionId, scenarioId, rating, comment, wasRealistic }) {
    try {
      const { error } = await supabase
        .from('feedback')
        .insert({
          user_id: auth.user?.id || null,
          session_id: sessionId || null,
          scenario_id: scenarioId,
          rating,
          comment: comment || null,
          was_realistic: wasRealistic ?? null,
        })
      if (error) throw error
      return true
    } catch (err) {
      console.error('[submitFeedback] Error:', err)
      return false
    }
  }

  async function track(event, payload = {}) {
    try {
      await supabase.from('analytics_events').insert({
        user_id: auth.user?.id || null,
        event,
        payload,
      })
    } catch {
      // Silent fail — analytics should never block the game
    }
  }

  async function fetchLeaderboard(type = 'global', scenarioId = null) {
    try {
      // Query game_sessions directly with a join instead of view
      // (views can have permission issues on some Supabase setups)
      let query = supabase
        .from('game_sessions')
        .select(`
          id, user_id, scenario_id, scenario_name, difficulty,
          score, market_share, revenue, completed_at,
          profiles ( username, avatar_url, ceo_rank )
        `)
        .order('score', { ascending: false })
        .limit(50)

      if (scenarioId) query = query.eq('scenario_id', scenarioId)

      if (type === 'weekly') {
        const weekStart = new Date()
        weekStart.setDate(weekStart.getDate() - weekStart.getDay())
        weekStart.setHours(0, 0, 0, 0)
        query = query.gte('completed_at', weekStart.toISOString())
      }

      const { data, error } = await query
      if (error) throw error

      // Flatten profiles join + add rank number
      return (data || []).map((row, i) => ({
        ...row,
        username: row.profiles?.username || 'Anonymous',
        avatar_url: row.profiles?.avatar_url || null,
        ceo_rank: row.profiles?.ceo_rank || 'Rookie',
        rank: i + 1,
      }))
    } catch (err) {
      console.error('[fetchLeaderboard] Error:', err)
      return []
    }
  }

  async function fetchMyHistory() {
    if (!auth.isLoggedIn) return []
    try {
      const { data, error } = await supabase
        .from('game_sessions')
        .select('*')
        .eq('user_id', auth.user.id)
        .order('completed_at', { ascending: false })
        .limit(20)
      if (error) throw error
      return data || []
    } catch (err) {
      console.error('[fetchMyHistory] Error:', err)
      return []
    }
  }

  async function fetchMyRank(scenarioId = null) {
    if (!auth.isLoggedIn) return null
    try {
      let query = supabase
        .from('game_sessions')
        .select('score')
        .eq('user_id', auth.user.id)
        .order('score', { ascending: false })
        .limit(1)

      if (scenarioId) query = query.eq('scenario_id', scenarioId)

      const { data } = await query
      if (!data?.length) return null
      const myBest = data[0].score

      let countQuery = supabase
        .from('game_sessions')
        .select('id', { count: 'exact', head: true })
        .gt('score', myBest)

      if (scenarioId) countQuery = countQuery.eq('scenario_id', scenarioId)

      const { count } = await countQuery
      return (count || 0) + 1
    } catch (err) {
      console.error('[fetchMyRank] Error:', err)
      return null
    }
  }

  return { saveSession, submitFeedback, track, fetchLeaderboard, fetchMyHistory, fetchMyRank }
}
