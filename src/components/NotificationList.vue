<script setup lang="ts">
import type { Notification } from '@/composables/useNotifications'

defineProps<{
  items: Notification[]
}>()

const emit = defineEmits<{
  dismiss: [id: string]
}>()
</script>

<template>
  <div class="notifications" aria-live="polite">
    <TransitionGroup name="toast">
      <div
        v-for="item in items"
        :key="item.id"
        class="toast"
        :class="`toast--${item.type}`"
        @click="emit('dismiss', item.id)"
      >
        {{ item.message }}
      </div>
    </TransitionGroup>
  </div>
</template>
