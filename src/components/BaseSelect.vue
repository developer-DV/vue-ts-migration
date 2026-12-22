<script setup lang="ts" generic="TValue">
import { computed } from 'vue'

type SelectOption<T> = {
  value: T
  label: string
}

const props = withDefaults(defineProps<{
  modelValue: TValue
  options: SelectOption<TValue>[]
  label?: string
}>(), {
  label: "",
})

const emit = defineEmits<{
  "update:modelValue": [value: TValue]
}>()

// Значения опций могут быть любого типа (строка, число, null),
// поэтому в <select> храним индекс опции, а наружу отдаём её value.
const selectedIndex = computed(() =>
  props.options.findIndex((option) => option.value === props.modelValue),
)

function onChange(event: Event) {
  const option = props.options[Number((event.target as HTMLSelectElement).value)]
  if (option) emit('update:modelValue', option.value)
}
</script>

<template>
  <label class="field">
    <span v-if="label" class="field__label">{{ label }}</span>
    <select class="input" :value="selectedIndex" @change="onChange">
      <option v-for="(option, index) in options" :key="String(option.value)" :value="index">
        {{ option.label }}
      </option>
    </select>
  </label>
</template>
