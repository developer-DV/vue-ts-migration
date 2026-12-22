<script setup lang="ts">
type Variant = "primary" | "secondary" | "danger" | "ghost"
type Size = "sm" | "md"

const { variant = "primary", size = "md", type = "button" } = defineProps<{
  variant?: Variant
  size?: Size
  type?: "button" | "submit" | "reset"
}>()
</script>

<template>
  <button :type="type" class="btn" :class="[`btn--${variant}`, `btn--${size}`]">
    <slot />
  </button>
</template>
