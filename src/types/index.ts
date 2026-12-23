import type { SORT_OPTIONS, EDITABLE_FIELDS, TASK_PRIORITIES, TASK_STATUSES } from "@/constants/task"
import type { TaskSchema, ISODateTimeSchema, ISODateSchema } from "@/schemas/task"
import type * as z from 'zod'

export type TaskStatus = (typeof TASK_STATUSES)[number]
export type TaskPriority = (typeof TASK_PRIORITIES)[number]
export type EditableField = (typeof EDITABLE_FIELDS)[number]

export interface User {
  id: number
  name: string
  username: string
  email: string
  company: string
}

export type Task = z.infer<typeof TaskSchema>
export type HistoryEntry = Task["history"][number]
export type TaskComment = Task["comments"][number]
export type ISODate = z.infer<typeof ISODateSchema>
export type ISODateTime = z.infer<typeof ISODateTimeSchema>

export type TaskDraft = Pick<Task, "title" | "description" | "status" | "priority" | "tags" | "assigneeId" | "dueDate">
export type TaskPatch = Partial<TaskDraft>

export type SortKey = (typeof SORT_OPTIONS)[number]['value']

export type SelectOption<T> = {
  value: T
  label: string
}