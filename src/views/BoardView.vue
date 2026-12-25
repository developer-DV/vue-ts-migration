<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import BaseButton from '@/components/BaseButton.vue'
import BaseModal from '@/components/BaseModal.vue'
import TaskColumn from '@/components/TaskColumn.vue'
import TaskFilters from '@/components/TaskFilters.vue'
import TaskForm from '@/components/TaskForm.vue'
import { TASK_STATUSES } from '@/constants/task'
import { useNotifier } from '@/composables/useNotifications'
import { useTaskFilters } from '@/composables/useTaskFilters'
import { useTasksStore } from '@/stores/tasks'
import { useUsersStore } from '@/stores/users'
import { groupByStatus } from '@/utils/task'
import type { Task, TaskDraft, TaskStatus } from '@/types'

const tasksStore = useTasksStore()
const usersStore = useUsersStore()
const { notify } = useNotifier()

const { tasks, allTags } = storeToRefs(tasksStore)
const { search, priority, tag, assignee, onlyOverdue, sortBy, filteredTasks, hasActiveFilters, resetFilters } =
  useTaskFilters(tasks)

const columns = computed(() => groupByStatus(filteredTasks.value))

const isFormOpen = ref(false)
const editingTask = ref<Task | null>(null)

function openCreateForm() {
  editingTask.value = null
  isFormOpen.value = true
}

function openEditForm(task: Task) {
  editingTask.value = task
  isFormOpen.value = true
}

function onSubmit(draft: TaskDraft) {
  if (editingTask.value) {
    tasksStore.updateTask(editingTask.value.id, draft)
    notify('Задача обновлена', 'success')
  } else {
    tasksStore.addTask(draft)
    notify('Задача создана', 'success')
  }
  isFormOpen.value = false
}

function onDelete(id: Task["id"]) {
  const task = tasksStore.getTaskById(id)
  if (!task || !confirm(`Удалить задачу «${task.title}»?`)) return
  tasksStore.removeTask(id)
  notify('Задача удалена')
}

function onMove(id: Task["id"], status: TaskStatus) {
  tasksStore.moveTask(id, status)
}
</script>

<template>
  <section class="page">
    <div class="page__header">
      <div>
        <h1>Доска задач</h1>
        <p class="muted">Показано {{ filteredTasks.length }} из {{ tasks.length }}</p>
      </div>
      <BaseButton @click="openCreateForm">+ Новая задача</BaseButton>
    </div>

    <TaskFilters
      v-model:search="search"
      v-model:priority="priority"
      v-model:tag="tag"
      v-model:assignee="assignee"
      v-model:only-overdue="onlyOverdue"
      v-model:sort-by="sortBy"
      :tags="allTags"
      :users="usersStore.users"
      :can-reset="hasActiveFilters"
      @reset="resetFilters"
    />

    <div class="board">
      <TaskColumn
        v-for="status in TASK_STATUSES"
        :key="status"
        :status="status"
        :tasks="columns[status]"
        @drop-task="onMove"
        @move="onMove"
        @edit="openEditForm"
        @delete="onDelete"
      />
    </div>

    <BaseModal v-model="isFormOpen" :title="editingTask ? 'Редактирование задачи' : 'Новая задача'">
      <TaskForm
        :key="editingTask?.id ?? 'new'"
        :task="editingTask"
        :users="usersStore.users"
        @submit="onSubmit"
        @cancel="isFormOpen = false"
      />
    </BaseModal>
  </section>
</template>
