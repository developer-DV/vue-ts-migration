<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from '@/components/BaseButton.vue'
import StatCard from '@/components/StatCard.vue'
import { PRIORITY_LABELS, STATUS_LABELS, TASK_PRIORITIES, TASK_STATUSES } from '@/constants/task'
import { useNotifier } from '@/composables/useNotifications'
import { useTasksStore } from '@/stores/tasks'
import { useUsersStore } from '@/stores/users'
import { isOverdue } from '@/utils/date'
import type { Task } from '@/types'

const tasksStore = useTasksStore()
const usersStore = useUsersStore()
const { notify } = useNotifier()

const stats = computed(() => tasksStore.stats)

function toBars<T extends string>(
  keys: readonly T[],
  counts: Partial<Record<T, number>>,
  labels: Record<T, string>
) {
  const total = stats.value.total || 1
  return keys.map((key) => {
    const count = counts[key] ?? 0
    return { key, label: labels[key], count, percent: Math.round((count / total) * 100) }
  })
}

const statusBars = computed(() => toBars(TASK_STATUSES, stats.value.byStatus, STATUS_LABELS))
const priorityBars = computed(() => toBars(TASK_PRIORITIES, stats.value.byPriority, PRIORITY_LABELS))

const topTags = computed(() =>
  Object.entries(stats.value.byTag)
    .sort(([, a], [, b]) => (b ?? 0) - (a ?? 0))
    .slice(0, 8),
)

interface WorkloadRow {
  key: NonNullable<Task["assigneeId"]> | 'unassigned'
  name: string
  total: number
  done: number
  overdue: number
}

const workload = computed(() => {
  const rows = new Map<WorkloadRow["key"], WorkloadRow>()
  for (const task of tasksStore.tasks) {
    const key = task.assigneeId ?? 'unassigned'
    let row = rows.get(key)
    if (!row) {
      const name =
        key === 'unassigned'
          ? 'Без исполнителя'
          : (usersStore.getUser(key)?.name ?? `Пользователь #${key}`)
      row = { key, name, total: 0, done: 0, overdue: 0 }
      rows.set(key, row)
    }
    row.total += 1
    if (task.status === 'done') row.done += 1
    if (isOverdue(task)) row.overdue += 1
  }

  return [...rows.values()].sort((a, b) => b.total - a.total)
})

function resetDemo() {
  if (!confirm('Все задачи будут заменены демо-данными. Продолжить?')) return
  tasksStore.resetToDemo()
  notify('Демо-данные восстановлены', 'success')
}
</script>

<template>
  <section class="page">
    <div class="page__header">
      <h1>Статистика</h1>
      <BaseButton variant="secondary" @click="resetDemo">Сбросить демо-данные</BaseButton>
    </div>

    <div class="stats-grid">
      <StatCard label="Всего задач" :value="stats.total" />
      <StatCard
        label="Выполнено"
        :value="`${stats.completionRate}%`"
        :hint="`${stats.byStatus.done ?? 0} задач`"
        tone="success"
      />
      <StatCard label="В работе" :value="stats.byStatus.in_progress ?? 0" tone="info" />
      <StatCard label="Просрочено" :value="stats.overdue" :tone="stats.overdue > 0 ? 'danger' : 'neutral'" />
    </div>

    <div class="stats-columns">
      <div class="card">
        <h3>По статусам</h3>
        <div v-for="bar in statusBars" :key="bar.key" class="bar">
          <div class="bar__label">
            <span>{{ bar.label }}</span>
            <span>{{ bar.count }}</span>
          </div>
          <div class="bar__track">
            <div class="bar__fill" :class="`bar__fill--${bar.key}`" :style="{ width: `${bar.percent}%` }" />
          </div>
        </div>
      </div>

      <div class="card">
        <h3>По приоритетам</h3>
        <div v-for="bar in priorityBars" :key="bar.key" class="bar">
          <div class="bar__label">
            <span>{{ bar.label }}</span>
            <span>{{ bar.count }}</span>
          </div>
          <div class="bar__track">
            <div class="bar__fill" :class="`bar__fill--${bar.key}`" :style="{ width: `${bar.percent}%` }" />
          </div>
        </div>
      </div>

      <div class="card">
        <h3>Популярные теги</h3>
        <p v-if="topTags.length === 0" class="muted">Тегов пока нет</p>
        <ul v-else class="tag-list">
          <li v-for="[tag, count] in topTags" :key="tag" class="tag">#{{ tag }} · {{ count }}</li>
        </ul>
      </div>
    </div>

    <div class="card">
      <h3>Нагрузка по исполнителям</h3>
      <table class="table">
        <thead>
          <tr>
            <th>Исполнитель</th>
            <th>Всего</th>
            <th>Готово</th>
            <th>Просрочено</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in workload" :key="row.key">
            <td>{{ row.name }}</td>
            <td>{{ row.total }}</td>
            <td>{{ row.done }}</td>
            <td :class="{ 'is-overdue': row.overdue > 0 }">{{ row.overdue }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
