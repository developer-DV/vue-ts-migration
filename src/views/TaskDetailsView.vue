<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import BaseButton from '@/components/BaseButton.vue'
import BaseModal from '@/components/BaseModal.vue'
import BaseSelect from '@/components/BaseSelect.vue'
import PriorityBadge from '@/components/PriorityBadge.vue'
import TaskForm from '@/components/TaskForm.vue'
import { PRIORITY_LABELS, STATUS_LABELS, TASK_PRIORITIES, TASK_STATUSES } from '@/constants/task'
import { useNotifier } from '@/composables/useNotifications'
import { useTasksStore } from '@/stores/tasks'
import { useUsersStore } from '@/stores/users'
import { formatDate, formatDateTime, isOverdue } from '@/utils/date'
import { describeHistoryEntry } from '@/utils/history'
import type { Task, TaskDraft, TaskPatch } from '@/types'

const props = defineProps<{
  id: Task["id"]
}>()

const router = useRouter()
const tasksStore = useTasksStore()
const usersStore = useUsersStore()
const { notify } = useNotifier()

const task = computed(() => tasksStore.getTaskById(props.id))
const overdue = computed(() => (task.value ? isOverdue(task.value) : false))
const history = computed(() => (task.value ? [...task.value.history].reverse() : []))

const statusOptions = TASK_STATUSES.map((value) => ({ value, label: STATUS_LABELS[value] }))
const priorityOptions = TASK_PRIORITIES.map((value) => ({ value, label: PRIORITY_LABELS[value] }))
const assigneeOptions = computed(() => [
  { value: null, label: 'Без исполнителя' },
  ...usersStore.users.map((user) => ({ value: user.id, label: user.name })),
])

function getUserName(id: Task["assigneeId"]) {
  if (id === null) return 'никто'
  return usersStore.getUser(id)?.name ?? `пользователь #${id}`
}

function update(patch: TaskPatch) {
  if (!task.value) return
  tasksStore.updateTask(task.value.id, patch)
}

const isEditOpen = ref(false)

function onEditSubmit(draft: TaskDraft) {
  update(draft)
  isEditOpen.value = false
  notify('Задача обновлена', 'success')
}

const commentText = ref('')

function submitComment() {
  const text = commentText.value.trim()
  if (!text || !task.value) return
  tasksStore.addComment(task.value.id, text)
  commentText.value = ''
  notify('Комментарий добавлен', 'success')
}

function removeTask() {
  if (!task.value || !confirm(`Удалить задачу «${task.value.title}»?`)) return
  tasksStore.removeTask(task.value.id)
  notify('Задача удалена')
  void router.push({ name: 'board' })
}
</script>

<template>
  <section class="page">
    <RouterLink :to="{ name: 'board' }" class="back-link">← К доске</RouterLink>

    <div v-if="!task" class="empty-state">
      <h1>Задача не найдена</h1>
      <p class="muted">Возможно, она была удалена.</p>
    </div>

    <template v-else>
      <div class="page__header">
        <div>
          <PriorityBadge :priority="task.priority" />
          <h1 class="details__title">{{ task.title }}</h1>
          <p class="muted">
            Создана {{ formatDateTime(task.createdAt) }} · обновлена {{ formatDateTime(task.updatedAt) }}
          </p>
        </div>
        <div class="page__actions">
          <BaseButton variant="secondary" @click="isEditOpen = true">Редактировать</BaseButton>
          <BaseButton variant="danger" @click="removeTask">Удалить</BaseButton>
        </div>
      </div>

      <div class="details">
        <div class="details__main">
          <div class="card">
            <h3>Описание</h3>
            <p v-if="task.description" class="details__description">{{ task.description }}</p>
            <p v-else class="muted">Описание не заполнено</p>
            <ul v-if="task.tags.length" class="tag-list">
              <li v-for="tag in task.tags" :key="tag" class="tag">#{{ tag }}</li>
            </ul>
          </div>

          <div class="card">
            <h3>Комментарии ({{ task.comments.length }})</h3>
            <ul class="comments">
              <li v-for="comment in task.comments" :key="comment.id" class="comment">
                <span class="comment__date">{{ formatDateTime(comment.createdAt) }}</span>
                <p>{{ comment.text }}</p>
              </li>
            </ul>
            <form class="comment-form" @submit.prevent="submitComment">
              <textarea
                v-model="commentText"
                class="input"
                rows="2"
                placeholder="Написать комментарий…"
                @keydown.ctrl.enter="submitComment"
              />
              <BaseButton type="submit" size="sm" :disabled="!commentText.trim()">Отправить</BaseButton>
            </form>
          </div>
        </div>

        <aside class="details__aside">
          <div class="card">
            <BaseSelect
              :model-value="task.status"
              label="Статус"
              :options="statusOptions"
              @update:model-value="update({ status: $event })"
            />
            <BaseSelect
              :model-value="task.priority"
              label="Приоритет"
              :options="priorityOptions"
              @update:model-value="update({ priority: $event })"
            />
            <BaseSelect
              :model-value="task.assigneeId"
              label="Исполнитель"
              :options="assigneeOptions"
              @update:model-value="update({ assigneeId: $event })"
            />
            <div class="field">
              <span class="field__label">Срок</span>
              <span :class="{ 'is-overdue': overdue }">
                {{ formatDate(task.dueDate) }}<template v-if="overdue"> — просрочено</template>
              </span>
            </div>
          </div>

          <div class="card">
            <h3>История</h3>
            <ol class="history">
              <li v-for="(entry, index) in history" :key="index">
                <span class="history__date">{{ formatDateTime(entry.at) }}</span>
                {{ describeHistoryEntry(entry, getUserName) }}
              </li>
            </ol>
          </div>
        </aside>
      </div>

      <BaseModal v-model="isEditOpen" title="Редактирование задачи">
        <TaskForm
          :task="task"
          :users="usersStore.users"
          @submit="onEditSubmit"
          @cancel="isEditOpen = false"
        />
      </BaseModal>
    </template>
  </section>
</template>
