import type { DatabaseSync } from 'node:sqlite';
import type { Project, Task } from '../shared/types.js';
import { priorities, statuses } from '../shared/types.js';

export const SEED_TIMESTAMP = '2026-01-15T12:00:00.000Z';
export const DEFAULT_SETTINGS = { defaultSort: 'createdAt', showCompleted: true } as const;
export const OWNERS = ['Alex Chen', 'Sam Rivera', 'Jordan Lee', 'Morgan Blake', 'Taylor Kim', 'Casey Patel'];

const projectNames = ['Website refresh', 'Customer onboarding', 'Platform reliability', 'Mobile experience', 'Research archive'];
const titles = [
  'Review onboarding flow', 'Review onboarding copy', 'Update dashboard layout', 'Update dashboard labels',
  'Prepare release checklist', 'Prepare release notes', 'Investigate loading performance', 'Investigate search performance',
  'Design account settings', 'Design notification settings', 'Document API responses', 'Document API errors',
  'Test project navigation', 'Test project filtering', 'Refine task editor', 'Refine task details',
  'Audit keyboard navigation', 'Audit focus indicators', 'Plan customer interviews', 'Plan customer follow-ups',
  'Review mobile layout', 'Review mobile spacing', 'Update empty states', 'Update error states',
  'Prepare accessibility review', 'Prepare accessibility fixes', 'Investigate sync delays', 'Investigate save delays',
  'Design activity timeline', 'Design activity filters', 'Document deployment steps', 'Document rollback steps',
  'Test date validation', 'Test owner validation', 'Refine search matching', 'Refine search sorting',
  'Audit project permissions', 'Audit project lifecycle', 'Plan usability sessions', 'Plan usability report',
];

export const seedProjects: Project[] = projectNames.map((name, index) => ({
  id: `project-${String(index + 1).padStart(3, '0')}`,
  name,
  description: `Planning and delivery for ${name.toLowerCase()}.`,
  archived: index === 4,
  createdAt: SEED_TIMESTAMP,
}));

export const seedTasks: Task[] = titles.map((title, index) => ({
  id: `task-${String(index + 1).padStart(3, '0')}`,
  title,
  description: `Coordinate with the team to ${title.toLowerCase()} and capture the outcome.`,
  projectId: seedProjects[index % seedProjects.length].id,
  status: statuses[index % statuses.length],
  priority: priorities[(index + Math.floor(index / 3)) % priorities.length],
  owner: OWNERS[index % OWNERS.length],
  dueDate: `2026-01-${String(5 + (index % 25)).padStart(2, '0')}`,
  createdAt: SEED_TIMESTAMP,
  updatedAt: SEED_TIMESTAMP,
}));

export function seedDatabase(db: DatabaseSync): void {
  const project = db.prepare('INSERT INTO projects (id, name, description, archived, createdAt) VALUES (?, ?, ?, ?, ?)');
  seedProjects.forEach((item) => {
    project.run(item.id, item.name, item.description, Number(item.archived), item.createdAt);
  });
  const task = db.prepare(`INSERT INTO tasks
    (id, title, description, projectId, status, priority, owner, dueDate, createdAt, updatedAt)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  const activity = db.prepare('INSERT INTO activity (id, taskId, title, action, createdAt) VALUES (?, ?, ?, ?, ?)');
  seedTasks.forEach((item, index) => {
    task.run(item.id, item.title, item.description, item.projectId, item.status, item.priority,
      item.owner, item.dueDate, item.createdAt, item.updatedAt);
    activity.run(`activity-${String(index + 1).padStart(3, '0')}`, item.id, item.title, 'created', item.createdAt);
  });
  db.prepare('INSERT INTO settings (id, defaultSort, showCompleted) VALUES (1, ?, 1)').run(DEFAULT_SETTINGS.defaultSort);
}
