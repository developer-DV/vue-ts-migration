<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import PriorityBadge from './PriorityBadge.vue'
import { STATUS_LABELS } from '@/constants/task'
import { formatDate, isOverdue } from '@/utils/date'
import { getAdjacentStatus } from '@/utils/task'
import { getInitials } from '@/utils/user'

const props = defineProps({
  task: {
    type: Object,
    required: true,
  },
  assignee: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['edit', 'delete', 'move'])

const isDragging = ref(false)

const overdue = computed(() => isOverdue(props.task))
const prevStatus = computed(() => getAdjacentStatus(props.task.status, -1))
const nextStatus = computed(() => getAdjacentStatus(props.task.status, 1))

function onDragStart(event) {
  if (!event.dataTransfer) return
  event.dataTransfer.setData('text/plain', props.task.id)
  event.dataTransfer.effectAllowed = 'move'
  isDragging.value = true
}
</script>

<template>
  <article
    class="task-card"
    :class="{ 'task-card--done': task.status === 'done', 'task-card--dragging': isDragging }"
    draggable="true"
    @dragstart="onDragStart"
    @dragend="isDragging = false"
  >
    <header class="task-card__header">
      <PriorityBadge :priority="task.priority" />
      <span v-if="task.dueDate" class="task-card__due" :class="{ 'is-overdue': overdue }">
        {{ overdue ? 'Просрочено' : 'до' }} {{ formatDate(task.dueDate) }}
      </span>
    </header>

    <RouterLink :to="{ name: 'task', params: { id: task.id } }" class="task-card__title">
      {{ task.title }}
    </RouterLink>
    <p v-if="task.description" class="task-card__description">{{ task.description }}</p>

    <ul v-if="task.tags.length" class="tag-list">
      <li v-for="tag in task.tags" :key="tag" class="tag">#{{ tag }}</li>
    </ul>

    <footer class="task-card__footer">
      <span class="avatar" :title="assignee ? assignee.name : 'Без исполнителя'">
        {{ assignee ? getInitials(assignee.name) : '?' }}
      </span>
      <span v-if="task.comments.length" class="task-card__meta" title="Комментарии">
        💬 {{ task.comments.length }}
      </span>
      <div class="task-card__actions">
        <button
          v-if="prevStatus"
          class="icon-btn"
          :title="`Переместить в «${STATUS_LABELS[prevStatus]}»`"
          @click="emit('move', task.id, prevStatus)"
        >
          ←
        </button>
        <button
          v-if="nextStatus"
          class="icon-btn"
          :title="`Переместить в «${STATUS_LABELS[nextStatus]}»`"
          @click="emit('move', task.id, nextStatus)"
        >
          →
        </button>
        <button class="icon-btn" title="Редактировать" @click="emit('edit', task)">✎</button>
        <button class="icon-btn icon-btn--danger" title="Удалить" @click="emit('delete', task.id)">
          ✕
        </button>
      </div>
    </footer>
  </article>
</template>
