<script setup>
import { onBeforeUnmount, watch } from 'vue'

const open = defineModel({ type: Boolean, default: false })

defineProps({
  title: {
    type: String,
    required: true,
  },
})

function close() {
  open.value = false
}

function onKeydown(event) {
  if (event.key === 'Escape') close()
}

watch(
  open,
  (value) => {
    if (value) document.addEventListener('keydown', onKeydown)
    else document.removeEventListener('keydown', onKeydown)
  },
  { immediate: true },
)

onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="modal-backdrop" @click.self="close">
        <div class="modal" role="dialog" aria-modal="true">
          <header class="modal__header">
            <h2>{{ title }}</h2>
            <button class="icon-btn" aria-label="Закрыть" @click="close">✕</button>
          </header>
          <div class="modal__body">
            <slot :close="close" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
