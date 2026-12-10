import type { SORT_OPTIONS, EDITABLE_FIELDS, TASK_PRIORITIES, TASK_STATUSES } from "@/constants/task"

export type TaskStatus = (typeof TASK_STATUSES)[number]
export type TaskPriority = (typeof TASK_PRIORITIES)[number]
export type EditableField = (typeof EDITABLE_FIELDS)[number]

export type ISODate = string & { readonly __brand: "ISODate" }
export type ISODateTime = string & { readonly __brand: "ISODateTime" }

export interface User {
  id: number
  name: string
  username: string
  email: string
  company: string
}

export interface TaskComment {
  id: string
  text: string
  createdAt: ISODateTime
}

export type HistoryEntry =
  | { type: "created", at: ISODateTime }
  | { type: "status_changed", at: ISODateTime, from: TaskStatus, to: TaskStatus }
  | { type: "priority_changed", at: ISODateTime, from: TaskPriority, to: TaskPriority }
  | { type: "assignee_changed", at: ISODateTime, from: Task["assigneeId"], to: Task["assigneeId"] }
  | { type: "edited", at: ISODateTime, fields: EditableField[] }
  | { type: "commented", at: ISODateTime, commentId: TaskComment["id"] }

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  assigneeId: User["id"] | null
  dueDate: ISODate | null
  createdAt: ISODateTime
  updatedAt: ISODateTime
  tags: string[]
  comments: TaskComment[]
  history: HistoryEntry[]
}

export type TaskDraft = Pick<Task, "title" | "description" | "status" | "priority" | "tags" | "assigneeId" | "dueDate">
export type TaskPatch = Partial<TaskDraft>

export type SortKey = (typeof SORT_OPTIONS)[number]['value']