export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { type, prompt } = body

  if (!prompt) throw createError({ statusCode: 400, statusMessage: 'Prompt required' })

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) throw createError({ statusCode: 500, statusMessage: 'GEMINI_API_KEY not set' })

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite-preview:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.8, maxOutputTokens: 1200 },
        }),
      }
    )

    if (!response.ok) {
      const err = await response.json()
      throw new Error(err?.error?.message || `Gemini error: ${response.status}`)
    }

    const data = await response.json()
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || ''
    const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()

    try {
      return { success: true, data: JSON.parse(cleaned), type }
    } catch {
      const match = cleaned.match(/\{[\s\S]*\}/)
      if (match) return { success: true, data: JSON.parse(match[0]), type }
      throw new Error('Could not parse JSON from response')
    }
  } catch (err) {
    console.error('Gemini API error:', err)
    throw createError({ statusCode: 500, statusMessage: err.message || 'Simulation failed' })
  }
})
