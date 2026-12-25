<script setup lang="ts">
import { computed, onMounted, reactive, ref, useTemplateRef } from 'vue'
import BaseButton from './BaseButton.vue'
import BaseSelect from './BaseSelect.vue'
import {
  MAX_TAGS,
  PRIORITY_LABELS,
  STATUS_LABELS,
  TASK_PRIORITIES,
  TASK_STATUSES,
} from '@/constants/task'
import { validateTask, type ValidationErrors } from '@/utils/validators'
import type { Task, TaskDraft, User } from '@/types'
import { ISODateSchema } from '@/schemas/task'

const { task = null, users = [] } = defineProps<{
  task?: Task | null
  users?: User[]
}>()

const emit = defineEmits<{
  submit: [draft: TaskDraft]
  cancel: []
}>()

function createEmptyDraft(): TaskDraft {
  return {
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium',
    tags: [],
    assigneeId: null,
    dueDate: null,
  }
}

function toDraft(task: Task): TaskDraft {
  return {
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    tags: [...task.tags],
    assigneeId: task.assigneeId,
    dueDate: task.dueDate,
  }
}

const isEdit = computed(() => task !== null)
const draft = reactive(task ? toDraft(task) : createEmptyDraft())
const errors = ref<ValidationErrors>({})
const tagInput = ref('')
const titleInput = useTemplateRef<HTMLInputElement>("titleInput")

const statusOptions = TASK_STATUSES.map((value) => ({ value, label: STATUS_LABELS[value] }))
const priorityOptions = TASK_PRIORITIES.map((value) => ({ value, label: PRIORITY_LABELS[value] }))
const assigneeOptions = computed(() => [
  { value: null, label: 'Без исполнителя' },
  ...users.map((user) => ({ value: user.id, label: user.name })),
])

onMounted(() => {
  titleInput.value?.focus()
})

function addTag(): void {
  const tag = tagInput.value.trim().toLowerCase().replace(/\s+/g, '-')
  if (tag && !draft.tags.includes(tag) && draft.tags.length < MAX_TAGS) {
    draft.tags.push(tag)
  }
  tagInput.value = ''
}

function removeTag(tag: string): void {
  draft.tags = draft.tags.filter((item) => item !== tag)
}

function onTagKeydown(event: KeyboardEvent): void {
  if (event.key === 'Enter' || event.key === ',') {
    event.preventDefault()
    addTag()
  } else if (event.key === 'Backspace' && tagInput.value === '') {
    draft.tags.pop()
  }
}

function onDueDateInput(event: Event): void {
  if (!(event.target instanceof HTMLInputElement)) return
  const result = ISODateSchema.safeParse(event.target.value)
  draft.dueDate = result.success ? result.data : null
}

function onSubmit(): void {
  const result = validateTask(draft, { allowPastDueDate: isEdit.value })
  errors.value = result.errors
  if (!result.valid) return

  emit('submit', {
    ...draft,
    title: draft.title.trim(),
    description: draft.description.trim(),
    tags: [...draft.tags],
  })
}
</script>

<template>
  <form class="task-form" novalidate @submit.prevent="onSubmit">
    <label class="field">
      <span class="field__label">Название *</span>
      <input
        ref="titleInput"
        v-model="draft.title"
        class="input"
        :class="{ 'input--error': errors.title }"
        placeholder="Что нужно сделать?"
      />
      <span v-if="errors.title" class="field__error">{{ errors.title }}</span>
    </label>

    <label class="field">
      <span class="field__label">Описание</span>
      <textarea v-model="draft.description" class="input" rows="3" placeholder="Детали задачи" />
    </label>

    <div class="form-row">
      <BaseSelect v-model="draft.status" label="Статус" :options="statusOptions" />
      <BaseSelect v-model="draft.priority" label="Приоритет" :options="priorityOptions" />
    </div>

    <div class="form-row">
      <BaseSelect v-model="draft.assigneeId" label="Исполнитель" :options="assigneeOptions" />
      <label class="field">
        <span class="field__label">Срок</span>
        <input
          type="date"
          class="input"
          :class="{ 'input--error': errors.dueDate }"
          :value="draft.dueDate ?? ''"
          @input="onDueDateInput"
        />
        <span v-if="errors.dueDate" class="field__error">{{ errors.dueDate }}</span>
      </label>
    </div>

    <div class="field">
      <span class="field__label">Теги ({{ draft.tags.length }}/{{ MAX_TAGS }})</span>
      <div class="tag-input input">
        <span v-for="tag in draft.tags" :key="tag" class="tag tag--removable">
          #{{ tag }}
          <button type="button" aria-label="Удалить тег" @click="removeTag(tag)">✕</button>
        </span>
        <input
          v-model="tagInput"
          :disabled="draft.tags.length >= MAX_TAGS"
          placeholder="Тег + Enter"
          @keydown="onTagKeydown"
          @blur="addTag"
        />
      </div>
      <span v-if="errors.tags" class="field__error">{{ errors.tags }}</span>
    </div>

    <div class="task-form__actions">
      <BaseButton variant="secondary" @click="emit('cancel')">Отмена</BaseButton>
      <BaseButton type="submit">{{ isEdit ? 'Сохранить' : 'Создать задачу' }}</BaseButton>
    </div>
  </form>
</template>
