<template>
  <button
    class="w-full text-left px-4 py-3 rounded-xl transition-all"
    :style="selected ? 'background: var(--accent-dim); border: 1px solid var(--accent);' : 'background: var(--bg-elevated); border: 1px solid var(--border);'"
    @click="$emit('click')"
  >
    <div class="flex items-start justify-between gap-2 mb-1">
      <span style="font-size:0.875rem; font-weight:600; font-family:var(--font-display);"
        :style="selected ? 'color:var(--accent)' : 'color:var(--text-primary)'">{{ move.title }}</span>
      <span class="px-2 py-0.5 rounded text-xs flex-shrink-0" :class="`risk-${move.risk}`">{{ move.risk }}</span>
    </div>
    <p style="font-size:0.78rem; color:var(--text-muted); line-height:1.5; margin-bottom: 0.5rem;">{{ move.description }}</p>
    <div v-if="selected" class="grid grid-cols-2 gap-2 mt-2">
      <div style="font-size:0.72rem; color: var(--success);">✓ {{ move.upside }}</div>
      <div style="font-size:0.72rem; color: var(--danger);">✗ {{ move.downside }}</div>
    </div>
  </button>
</template>
<script setup>
defineProps({ move: Object, selected: Boolean })
defineEmits(['click'])
</script>
