import { type SORT_OPTIONS, type EDITABLE_FIELDS, type TASK_PRIORITIES, type TASK_STATUSES } from "@/constants/task"

export type TaskStatus = (typeof TASK_STATUSES)[number]
export type TaskPriority = (typeof TASK_PRIORITIES)[number]
export type EditableField = (typeof EDITABLE_FIELDS)[number]

export type ISODate = string & { readonly __brand: "ISODate" }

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
  createdAt: string
}

export type HistoryEntry =
  | { type: "created", at: string }
  | { type: "status_changed", at: string, from: TaskStatus, to: TaskStatus }
  | { type: "priority_changed", at: string, from: TaskPriority, to: TaskPriority }
  | { type: "assignee_changed", at: string, from: Task["assigneeId"], to: Task["assigneeId"] }
  | { type: "edited", at: string, fields: EditableField[] }
  | { type: "commented", at: string, commentId: TaskComment["id"] }

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  assigneeId: User["id"] | null
  dueDate: ISODate | null
  createdAt: string
  updatedAt: string
  tags: string[]
  comments: TaskComment[]
  history: HistoryEntry[]
}

export type TaskDraft = Pick<Task, "title" | "description" | "status" | "priority" | "tags" | "assigneeId" | "dueDate">
export type TaskPatch = Partial<TaskDraft>

export type SortKey = (typeof SORT_OPTIONS)[number]['value']