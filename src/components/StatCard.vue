<script setup lang="ts">
type Tone = "success" | "info" | "danger" | "neutral"

const { hint = "", tone = "neutral" } = defineProps<{
  label: string
  value: string | number
  hint?: string
  tone?: Tone
}>()
</script>

<template>
  <div class="stat-card" :class="`stat-card--${tone}`">
    <span class="stat-card__label">{{ label }}</span>
    <strong class="stat-card__value">{{ value }}</strong>
    <span v-if="hint" class="stat-card__hint">{{ hint }}</span>
  </div>
</template>
