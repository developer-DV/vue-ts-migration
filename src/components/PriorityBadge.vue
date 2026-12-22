<script setup lang="ts">
import { PRIORITY_LABELS } from '@/constants/task'
import type { TaskPriority } from '@/types'

defineProps<{
  priority: TaskPriority
}>()
</script>

<template>
  <span class="badge" :class="`badge--${priority}`">{{ PRIORITY_LABELS[priority] }}</span>
</template>
