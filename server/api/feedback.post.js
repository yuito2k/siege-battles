import { useSupabaseAdmin } from '~/utils/supabase.js'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const supabase = useSupabaseAdmin()

  const { error } = await supabase.from('feedback').insert({
    user_id: body.userId || null,
    session_id: body.sessionId || null,
    scenario_id: body.scenarioId,
    rating: body.rating,
    comment: body.comment || null,
    was_realistic: body.wasRealistic,
  })

  if (error) throw createError({ statusCode: 500, statusMessage: error.message })
  return { success: true }
})
