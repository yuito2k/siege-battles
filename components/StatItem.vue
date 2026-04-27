<template>
  <div>
    <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.08em; font-family: var(--font-display); margin-bottom: 0.5rem;">{{ label }}</div>
    <div style="font-size: 1.1rem; font-family: var(--font-display); font-weight: 700; color: var(--text-primary); margin-bottom: 0.5rem;">{{ value }}</div>
    <div v-if="bar !== undefined" class="stat-bar-bg">
      <div class="stat-bar-fill" :style="`width: ${bar}%; background: ${barColor};`"></div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  label: String,
  value: String,
  bar: { type: Number, default: undefined },
})
const barColor = computed(() => {
  if (props.bar === undefined) return 'var(--accent)'
  if (props.bar >= 70) return 'var(--success)'
  if (props.bar >= 40) return 'var(--warning)'
  return 'var(--danger)'
})
</script>
