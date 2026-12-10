export const statuses = ['todo', 'in_progress', 'completed'] as const;
export const priorities = ['low', 'medium', 'high'] as const;
export const sorts = ['createdAt', 'updatedAt', 'title', 'dueDate', 'priority', 'status', 'owner'] as const;
export type Status = typeof statuses[number];
export type Priority = typeof priorities[number];
export type Sort = typeof sorts[number];
export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  archived: boolean;
}
export interface Task {
  id: string;
  title: string;
  description: string;
  projectId: string;
  status: Status;
  priority: Priority;
  owner: string;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}
export interface Settings {
  defaultSort: Sort;
  showCompleted: boolean;
}
export interface Dashboard {
  total: number;
  inProgress: number;
  completed: number;
  overdue: number;
  byProject: { projectId: string; name: string; count: number }[];
  recentActivity: { id: string; taskId: string | null; title: string; action: string; createdAt: string }[];
}
export const statusLabels: Record<Status, string> = {
  todo: 'To do', in_progress: 'In progress', completed: 'Completed',
};
