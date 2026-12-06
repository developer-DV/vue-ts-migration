<script setup>
import { computed } from 'vue'

// Значения опций могут быть любого типа (строка, число, null),
// поэтому в <select> храним индекс опции, а наружу отдаём её value.
const props = defineProps({
  modelValue: {
    required: true,
  },
  options: {
    type: Array,
    required: true,
  },
  label: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])

const selectedIndex = computed(() =>
  props.options.findIndex((option) => option.value === props.modelValue),
)

function onChange(event) {
  const option = props.options[Number(event.target.value)]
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
