<script setup lang="ts">
import { ref } from 'vue'
import TaskCard from './TaskCard.vue'
import { STATUS_LABELS } from '@/constants/task'
import { useUsersStore } from '@/stores/users'
import type { Task, TaskStatus } from '@/types'

interface Props {
  status: TaskStatus
  tasks: Task[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  "drop-task": [taskId: Task["id"], status: TaskStatus]
  edit: [task: Task]
  delete: [taskId: Task["id"]]
  move: [id: Task["id"], status: TaskStatus]
}>()

const usersStore = useUsersStore()
const isOver = ref(false)

function onDragLeave(event: DragEvent): void {
  const { currentTarget, relatedTarget } = event
  // dragleave срабатывает и при переходе на дочерний элемент — игнорируем такие случаи
  if (
    currentTarget instanceof Node &&
    relatedTarget instanceof Node &&
    currentTarget.contains(relatedTarget)
  ) return
  isOver.value = false
}

function onDrop(event: DragEvent): void {
  isOver.value = false
  const taskId = event.dataTransfer?.getData('text/plain')
  if (taskId) emit('drop-task', taskId, props.status)
}
</script>

<template>
  <section
    class="column"
    :class="[`column--${status}`, { 'column--over': isOver }]"
    @dragover.prevent="isOver = true"
    @dragleave="onDragLeave"
    @drop.prevent="onDrop"
  >
    <header class="column__header">
      <h2>{{ STATUS_LABELS[status] }}</h2>
      <span class="column__count">{{ tasks.length }}</span>
    </header>

    <TransitionGroup tag="div" name="list" class="column__list">
      <TaskCard
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        :assignee="usersStore.getUser(task.assigneeId)"
        @edit="emit('edit', $event)"
        @delete="emit('delete', $event)"
        @move="(id, nextStatus) => emit('move', id, nextStatus)"
      />
    </TransitionGroup>

    <p v-if="tasks.length === 0" class="column__empty">Перетащите задачу сюда</p>
  </section>
</template>
