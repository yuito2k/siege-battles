<template>
  <Teleport to="body">
    <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center px-4" style="background: rgba(0,0,0,0.7); backdrop-filter: blur(8px);">
      <div class="w-full max-w-md animate-fade-up" style="background: var(--bg-card); border: 1px solid var(--border-bright); border-radius: 20px; padding: 2rem;">

        <h2 style="font-size: 1.4rem; color: var(--text-primary); margin-bottom: 0.5rem;">How was this scenario?</h2>
        <p style="color: var(--text-muted); font-size: 0.875rem; margin-bottom: 1.5rem;">Your feedback helps improve Siege Battles</p>

        <!-- Star rating -->
        <div class="flex gap-2 mb-4">
          <button v-for="n in 5" :key="n"
            @click="rating = n"
            style="font-size: 1.75rem; background: none; border: none; cursor: pointer; transition: transform 0.1s;"
            :style="n <= rating ? 'filter: none;' : 'filter: grayscale(1) opacity(0.4);'"
          >⭐</button>
        </div>

        <!-- Was it realistic? -->
        <div class="mb-4">
          <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.6rem;">Was the simulation realistic?</p>
          <div class="flex gap-2">
            <button class="pill" :class="{ selected: wasRealistic === true }" @click="wasRealistic = true">👍 Yes</button>
            <button class="pill" :class="{ selected: wasRealistic === false }" @click="wasRealistic = false">👎 Not really</button>
          </div>
        </div>

        <!-- Comment -->
        <textarea
          v-model="comment"
          placeholder="Any thoughts? What would you improve? (optional)"
          rows="3"
          class="w-full px-4 py-3 rounded-xl text-sm mb-4 resize-none"
          style="background: var(--bg-elevated); border: 1px solid var(--border-bright); color: var(--text-primary); outline: none;"
        ></textarea>

        <!-- Actions -->
        <div class="flex gap-3">
          <button class="btn-primary flex-1 justify-center" :disabled="!rating || submitting" @click="submit">
            <div v-if="submitting" class="spinner" style="width:14px;height:14px;border-color:rgba(0,0,0,0.2);border-top-color:#0a0a0f;"></div>
            <span>{{ submitting ? 'Sending...' : 'Submit Feedback' }}</span>
          </button>
          <button class="btn-secondary" @click="$emit('skip')">Skip</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
const props = defineProps({
  show: Boolean,
  sessionId: String,
  scenarioId: String,
})
const emit = defineEmits(['submitted', 'skip'])

const rating = ref(0)
const wasRealistic = ref(null)
const comment = ref('')
const submitting = ref(false)

const submit = async () => {
  if (!rating.value) return
  submitting.value = true
  try {
    await $fetch('/api/feedback', {
      method: 'POST',
      body: {
        sessionId: props.sessionId,
        scenarioId: props.scenarioId,
        rating: rating.value,
        comment: comment.value,
        wasRealistic: wasRealistic.value,
      },
    })
    emit('submitted')
  } catch (e) {
    console.error(e)
    emit('submitted') // Don't block user
  } finally {
    submitting.value = false
  }
}
</script>
