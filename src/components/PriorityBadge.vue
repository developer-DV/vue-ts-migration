<script setup>
import { PRIORITY_LABELS } from '@/constants/task'

defineProps({
  priority: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <span class="badge" :class="`badge--${priority}`">{{ PRIORITY_LABELS[priority] }}</span>
</template>
