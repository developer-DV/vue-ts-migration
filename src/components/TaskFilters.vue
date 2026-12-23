<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from './BaseButton.vue'
import BaseSelect from './BaseSelect.vue'
import { PRIORITY_LABELS, SORT_OPTIONS, TASK_PRIORITIES } from '@/constants/task'
import type { SelectOption, SortKey, User } from '@/types'
import type { AssigneeFilter, PriorityFilter } from '@/composables/useTaskFilters'

const search = defineModel<string>('search', { required: true })
const priority = defineModel<PriorityFilter>('priority', { required: true })
const tag = defineModel<string>('tag', { required: true })
const assignee = defineModel<AssigneeFilter>('assignee', { required: true })
const onlyOverdue = defineModel<boolean>('onlyOverdue', { required: true })
const sortBy = defineModel<SortKey>('sortBy', { required: true })

const { tags = [], users = [], canReset = false } = defineProps<{
  users?: User[]
  tags?: string[]
  canReset?: boolean
}>()

const emit = defineEmits<{
  reset: []
}>()

const priorityOptions: SelectOption<PriorityFilter>[] = [
  { value: 'all', label: 'Любой' },
  ...TASK_PRIORITIES.map((value) => ({ value, label: PRIORITY_LABELS[value] })),
]

const tagOptions = computed<SelectOption<"all" | string>[]>(() => [
  { value: 'all', label: 'Все теги' },
  ...tags.map((value) => ({ value, label: `#${value}` })),
])

const assigneeOptions = computed<SelectOption<AssigneeFilter>[]>(() => [
  { value: 'all', label: 'Все' },
  { value: 'unassigned', label: 'Без исполнителя' },
  ...users.map((user) => ({ value: user.id, label: user.name })),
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
