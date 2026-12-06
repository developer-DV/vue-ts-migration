<script setup>
defineProps({
  items: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['dismiss'])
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
