<template>
  <div>
    <p style="font-size: 0.8rem; color: var(--text-muted); letter-spacing: 0.1em; text-transform: uppercase; font-family: var(--font-display); margin-bottom: 0.75rem;">Difficulty</p>
    <div class="flex gap-2 flex-wrap">
      <button
        v-for="d in DIFFICULTIES" :key="d.id"
        class="pill"
        :class="{ selected: modelValue === d.id }"
        :style="modelValue === d.id ? `border-color: ${d.color}; color: ${d.color}; background: ${d.color}18;` : ''"
        @click="$emit('update:modelValue', d.id)"
      >
        {{ d.emoji }} {{ d.label }}
      </button>
    </div>
    <p v-if="current" style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.6rem;">{{ current.desc }}</p>
  </div>
</template>

<script setup>
import { DIFFICULTIES } from '~/utils/prompts.js'
const props = defineProps({ modelValue: String })
defineEmits(['update:modelValue'])
const current = computed(() => DIFFICULTIES.find(d => d.id === props.modelValue))
</script>
