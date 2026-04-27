import { useSupabaseAdmin } from '~/utils/supabase.js'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const { type = 'global', scenario_id } = query

  const supabase = useSupabaseAdmin()
  const view = type === 'weekly' ? 'leaderboard_weekly' : 'leaderboard_global'

  let q = supabase.from(view).select('*').limit(50)
  if (scenario_id) q = q.eq('scenario_id', scenario_id)

  const { data, error } = await q
  if (error) throw createError({ statusCode: 500, statusMessage: error.message })
  return { data: data || [] }
})
