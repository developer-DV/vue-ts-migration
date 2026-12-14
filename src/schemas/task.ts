import type { TaskDraft } from '@/types'
import { EDITABLE_FIELDS, TASK_PRIORITIES, TASK_STATUSES } from "@/constants/task"
import * as z from "zod"

export const ISODateTimeSchema = z.iso.datetime().brand<"ISODateTime">()
export const ISODateSchema = z.iso.date().brand<"ISODate">()
const TaskStatusSchema = z.enum(TASK_STATUSES)
const TaskPrioritySchema = z.enum(TASK_PRIORITIES)

// проверка вынесена сюда из constants, чтобы не было циклической зависимости типов
EDITABLE_FIELDS satisfies readonly (keyof TaskDraft)[]

export const TaskSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  status: TaskStatusSchema,
  priority: TaskPrioritySchema,
  assigneeId: z.number().nullable(),
  dueDate: ISODateSchema.nullable(),
  createdAt: ISODateTimeSchema,
  updatedAt: ISODateTimeSchema,
  tags: z.array(z.string()),
  comments: z.array(z.object({
    id: z.string(),
    text: z.string(),
    createdAt: ISODateTimeSchema
  })),
  history: z.array(z.discriminatedUnion("type", [
    z.object({ type: z.literal("created"), at: ISODateTimeSchema }),
    z.object({ type: z.literal("status_changed"), at: ISODateTimeSchema, from: TaskStatusSchema, to: TaskStatusSchema }),
    z.object({ type: z.literal("priority_changed"), at: ISODateTimeSchema, from: TaskPrioritySchema, to: TaskPrioritySchema }),
    z.object({ type: z.literal("assignee_changed"), at: ISODateTimeSchema, from: z.number().nullable(), to: z.number().nullable() }),
    z.object({ type: z.literal("edited"), at: ISODateTimeSchema, fields: z.array(z.enum(EDITABLE_FIELDS)) }),
    z.object({ type: z.literal("commented"), at: ISODateTimeSchema, commentId: z.string() }),
  ]))
})

export const TaskListSchema = z.array(TaskSchema)
