<script setup lang="ts" generic="TValue">
import { computed } from 'vue'
import type { SelectOption } from '@/types'

const props = withDefaults(defineProps<{
  modelValue: TValue
  options: readonly SelectOption<TValue>[]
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
  // Обработчик висит только на <select> в шаблоне этого компонента, поэтому target всегда HTMLSelectElement.
  // Можно было бы сузить через instanceof (как в TaskForm), здесь показан вариант с утверждением типа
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
