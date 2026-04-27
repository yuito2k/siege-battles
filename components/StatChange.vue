<template>
  <div>
    <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.08em; font-family: var(--font-display); margin-bottom: 0.5rem;">{{ label }}</div>
    <div class="flex items-baseline gap-2 mb-1">
      <span style="font-size: 1.1rem; font-family: var(--font-display); font-weight: 700; color: var(--text-primary);">{{ value }}{{ unit }}</span>
      <span v-if="change !== undefined" style="font-size: 0.8rem; font-weight: 600;" :style="changeStyle">
        {{ change >= 0 ? '+' : '' }}{{ change }}{{ unit }}
      </span>
    </div>
    <div v-if="isBar" class="stat-bar-bg">
      <div class="stat-bar-fill" :style="`width: ${value}%; background: ${barColor};`"></div>
    </div>
  </div>
</template>
<script setup>
const props = defineProps({
  label: String, value: Number,
  unit: { type: String, default: '' },
  change: { type: Number, default: undefined },
  isBar: { type: Boolean, default: false },
})
const changeStyle = computed(() => ({ color: props.change >= 0 ? 'var(--success)' : 'var(--danger)' }))
const barColor = computed(() => {
  if (props.value >= 70) return 'var(--success)'
  if (props.value >= 40) return 'var(--warning)'
  return 'var(--danger)'
})
</script>
