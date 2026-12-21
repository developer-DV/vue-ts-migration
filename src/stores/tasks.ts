import { defineStore } from 'pinia'
import { computed } from 'vue'
import { EDITABLE_FIELDS } from '@/constants/task'
import { useLocalStorage } from '@/composables/useLocalStorage'
import { countBy, isShallowEqual, uniqueSorted } from '@/utils/array'
import { isOverdue, toISODateTime } from '@/utils/date'
import { isTaskList } from '@/utils/guards'
import { createId } from '@/utils/id'
import { createSeedTasks } from '@/utils/seed'
import { groupByStatus } from '@/utils/task'
import type { HistoryEntry, ISODateTime, Task, TaskComment, TaskDraft, TaskPatch, TaskStatus } from '@/types'

const STORAGE_KEY = 'taskflow:tasks'

export const useTasksStore = defineStore('tasks', () => {
  const tasks = useLocalStorage(STORAGE_KEY, createSeedTasks(), isTaskList)

  const tasksByStatus = computed(() => groupByStatus(tasks.value))

  const allTags = computed(() => uniqueSorted(tasks.value.flatMap((task) => task.tags)))

  const stats = computed(() => {
    const total = tasks.value.length
    const byStatus = countBy(tasks.value, (task) => task.status)
    const byPriority = countBy(tasks.value, (task) => task.priority)
    const byTag = countBy(
      tasks.value.flatMap((task) => task.tags),
      (tag) => tag,
    )
    const overdue = tasks.value.filter(isOverdue).length
    const done = byStatus.done ?? 0
    const completionRate = total === 0 ? 0 : Math.round((done / total) * 100)

    return { total, byStatus, byPriority, byTag, overdue, completionRate }
  })

  function getTaskById(id: string): Task | undefined {
    return tasks.value.find((task) => task.id === id)
  }

  function addTask(draft: TaskDraft): Task {
    const now = toISODateTime(new Date())
    const task: Task = {
      ...draft,
      id: createId(),
      createdAt: now,
      updatedAt: now,
      comments: [],
      history: [{ type: 'created', at: now }],
    }
    tasks.value.unshift(task)
    return task
  }

  function collectHistory(task: Task, patch: TaskPatch, at: ISODateTime): HistoryEntry[] {
    const entries: HistoryEntry[] = []

    if (patch.status !== undefined && patch.status !== task.status) {
      entries.push({ type: 'status_changed', at, from: task.status, to: patch.status })
    }
    if (patch.priority !== undefined && patch.priority !== task.priority) {
      entries.push({ type: 'priority_changed', at, from: task.priority, to: patch.priority })
    }
    if (patch.assigneeId !== undefined && patch.assigneeId !== task.assigneeId) {
      entries.push({ type: 'assignee_changed', at, from: task.assigneeId, to: patch.assigneeId })
    }

    const editedFields = EDITABLE_FIELDS.filter(
      (field) => patch[field] !== undefined && !isShallowEqual(patch[field], task[field]),
    )
    if (editedFields.length > 0) {
      entries.push({ type: 'edited', at, fields: editedFields })
    }

    return entries
  }

  function updateTask(id: string, patch: TaskPatch): Task | null {
    const task = getTaskById(id)
    if (!task) return null

    const now = toISODateTime(new Date())
    const entries = collectHistory(task, patch, now)
    if (entries.length === 0) return task

    Object.assign(task, patch, { updatedAt: now })
    task.history.push(...entries)
    return task
  }

  function moveTask(id: string, status: TaskStatus): Task | null {
    return updateTask(id, { status })
  }

  function removeTask(id: string): boolean {
    const index = tasks.value.findIndex((task) => task.id === id)
    if (index === -1) return false
    tasks.value.splice(index, 1)
    return true
  }

  function addComment(taskId: string, text: string): TaskComment | null {
    const task = getTaskById(taskId)
    if (!task) return null

    const now = toISODateTime(new Date())
    const comment: TaskComment = { id: createId(), text, createdAt: now }
    task.comments.push(comment)
    task.history.push({ type: 'commented', at: now, commentId: comment.id })
    task.updatedAt = now
    return comment
  }

  function resetToDemo(): void {
    tasks.value = createSeedTasks()
  }

  return {
    tasks,
    tasksByStatus,
    allTags,
    stats,
    getTaskById,
    addTask,
    updateTask,
    moveTask,
    removeTask,
    addComment,
    resetToDemo,
  }
})
