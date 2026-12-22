<script setup>
import { computed } from 'vue'
import BaseButton from './BaseButton.vue'
import BaseSelect from './BaseSelect.vue'
import { PRIORITY_LABELS, SORT_OPTIONS, TASK_PRIORITIES } from '@/constants/task'

// Помни, что проверку v-model и readonly для SORT_OPTIONS ты сделаешь при миграции TaskFilters. Дальше по плану BaseModal.

const search = defineModel('search', { type: String, required: true })
const priority = defineModel('priority', { required: true })
const tag = defineModel('tag', { required: true })
const assignee = defineModel('assignee', { required: true })
const onlyOverdue = defineModel('onlyOverdue', { type: Boolean, required: true })
const sortBy = defineModel('sortBy', { type: String, required: true })

const props = defineProps({
  tags: {
    type: Array,
    default: () => [],
  },
  users: {
    type: Array,
    default: () => [],
  },
  canReset: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['reset'])

const priorityOptions = [
  { value: 'all', label: 'Любой' },
  ...TASK_PRIORITIES.map((value) => ({ value, label: PRIORITY_LABELS[value] })),
]

const tagOptions = computed(() => [
  { value: 'all', label: 'Все теги' },
  ...props.tags.map((value) => ({ value, label: `#${value}` })),
])

const assigneeOptions = computed(() => [
  { value: 'all', label: 'Все' },
  { value: 'unassigned', label: 'Без исполнителя' },
  ...props.users.map((user) => ({ value: user.id, label: user.name })),
])
</script>

<template>
  <div class="filters">
    <label class="field filters__search">
      <span class="field__label">Поиск</span>
      <input v-model="search" class="input" type="search" placeholder="Название или описание" />
    </label>
    <BaseSelect v-model="priority" label="Приоритет" :options="priorityOptions" />
    <BaseSelect v-model="tag" label="Тег" :options="tagOptions" />
    <BaseSelect v-model="assignee" label="Исполнитель" :options="assigneeOptions" />
    <BaseSelect v-model="sortBy" label="Сортировка" :options="SORT_OPTIONS" />
    <label class="checkbox">
      <input v-model="onlyOverdue" type="checkbox" />
      Только просроченные
    </label>
    <BaseButton v-if="canReset" variant="ghost" size="sm" @click="emit('reset')">
      Сбросить
    </BaseButton>
  </div>
</template>
