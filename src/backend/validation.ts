import { z } from 'zod';
import { priorities, sorts, statuses } from '../shared/types.js';

const identifier = (prefix: string) => z.string().regex(
  new RegExp(`^${prefix}-(?:\\d{3}|[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$`, 'i'),
  `Invalid ${prefix} identifier.`,
);
export const projectIdSchema = identifier('project');
export const taskIdSchema = identifier('task');
const name = z.string().trim().min(1).max(200);
const description = z.string().max(10000);
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}, 'Expected a valid calendar date (YYYY-MM-DD).').nullable();

export const createProjectSchema = z.strictObject({
  name,
  description: description.default(''),
});
export const patchProjectSchema = z.strictObject({
  name: name.optional(),
  description: description.optional(),
  archived: z.boolean().optional(),
}).refine((value) => Object.keys(value).length > 0, 'Provide at least one field.');

const taskFields = {
  title: name,
  description,
  projectId: projectIdSchema,
  status: z.enum(statuses),
  priority: z.enum(priorities),
  owner: z.string().trim().min(1).max(100),
  dueDate: date,
};
export const createTaskSchema = z.strictObject({
  ...taskFields,
  description: description.default(''),
  status: taskFields.status.default('todo'),
  priority: taskFields.priority.default('medium'),
  owner: taskFields.owner.default('Unassigned'),
  dueDate: date.default(null),
});
export const patchTaskSchema = z.strictObject(taskFields).partial()
  .refine((value) => Object.keys(value).length > 0, 'Provide at least one field.');
export const taskQuerySchema = z.strictObject({
  search: z.string().trim().max(200).optional(),
  projectId: projectIdSchema.optional(),
  status: z.enum(statuses).optional(),
  priority: z.enum(priorities).optional(),
  sort: z.enum(sorts).optional(),
  order: z.enum(['asc', 'desc']).default('asc'),
  showCompleted: z.enum(['true', 'false']).transform((value) => value === 'true').optional(),
});
export const patchSettingsSchema = z.strictObject({
  defaultSort: z.enum(sorts).optional(),
  showCompleted: z.boolean().optional(),
}).refine((value) => Object.keys(value).length > 0, 'Provide at least one field.');

export type CreateProject = z.infer<typeof createProjectSchema>;
export type PatchProject = z.infer<typeof patchProjectSchema>;
export type CreateTask = z.infer<typeof createTaskSchema>;
export type PatchTask = z.infer<typeof patchTaskSchema>;
export type TaskQuery = z.infer<typeof taskQuerySchema>;
export type PatchSettings = z.infer<typeof patchSettingsSchema>;
