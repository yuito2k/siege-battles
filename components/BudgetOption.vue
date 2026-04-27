<template>
  <button class="w-full text-left px-4 py-3 rounded-xl transition-all" :style="selected ? 'background: var(--accent-dim); border: 1px solid var(--accent);' : 'background: var(--bg-elevated); border: 1px solid var(--border); color: var(--text-secondary);'" @click="$emit('click')">
    <div class="flex items-center gap-3">
      <span class="text-xl">{{ option.emoji }}</span>
      <div>
        <div style="font-size: 0.9rem; font-weight: 600; font-family: var(--font-display);" :style="selected ? 'color: var(--accent)' : 'color: var(--text-primary)'">{{ option.label }}</div>
        <div style="font-size: 0.78rem; color: var(--text-muted);">{{ option.desc }}</div>
      </div>
    </div>
  </button>
</template>
<script setup>
defineProps({ option: Object, selected: Boolean })
defineEmits(['click'])
</script>
