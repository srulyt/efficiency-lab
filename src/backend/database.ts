import { randomUUID } from 'node:crypto';
import { existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type { Dashboard, Project, Settings, Task } from '../shared/types.js';
import { ApiError, notFound } from './errors.js';
import { seedDatabase } from './seed.js';
import type { CreateProject, CreateTask, PatchProject, PatchSettings, PatchTask, TaskQuery } from './validation.js';

export interface DatabaseOptions {
  now?: () => Date;
  seed?: boolean;
}

export function databasePath(): string {
  return process.env.DB_PATH || 'data/flowdesk.sqlite';
}

export function runtimeNow(): Date {
  const date = process.env.FLOWDESK_NOW ? new Date(process.env.FLOWDESK_NOW) : new Date();
  if (!Number.isFinite(date.getTime())) {
    throw new Error('FLOWDESK_NOW must contain a valid timestamp.');
  }
  return date;
}

const schema = `
  CREATE TABLE IF NOT EXISTS metadata (key TEXT PRIMARY KEY, value TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 200),
    description TEXT NOT NULL DEFAULT '',
    archived INTEGER NOT NULL DEFAULT 0 CHECK (archived IN (0, 1)),
    createdAt TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS tasks (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL CHECK (length(trim(title)) BETWEEN 1 AND 200),
    description TEXT NOT NULL DEFAULT '',
    projectId TEXT NOT NULL REFERENCES projects(id),
    status TEXT NOT NULL CHECK (status IN ('todo', 'in_progress', 'completed')),
    priority TEXT NOT NULL CHECK (priority IN ('low', 'medium', 'high')),
    owner TEXT NOT NULL,
    dueDate TEXT,
    createdAt TEXT NOT NULL,
    updatedAt TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS activity (
    sequence INTEGER PRIMARY KEY AUTOINCREMENT,
    id TEXT NOT NULL UNIQUE,
    taskId TEXT REFERENCES tasks(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    action TEXT NOT NULL,
    createdAt TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS settings (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    defaultSort TEXT NOT NULL,
    showCompleted INTEGER NOT NULL CHECK (showCompleted IN (0, 1))
  );
  CREATE INDEX IF NOT EXISTS tasks_project ON tasks(projectId);
  CREATE INDEX IF NOT EXISTS tasks_status ON tasks(status);
  CREATE INDEX IF NOT EXISTS activity_recency ON activity(createdAt DESC, sequence DESC);
`;

function projectFromRow(row: Record<string, unknown>): Project {
  return {
    id: row.id as string,
    name: row.name as string,
    description: row.description as string,
    archived: row.archived === 1,
    createdAt: row.createdAt as string,
  };
}

function taskFromRow(row: Record<string, unknown>): Task {
  return {
    id: row.id as string,
    title: row.title as string,
    description: row.description as string,
    projectId: row.projectId as string,
    status: row.status as Task['status'],
    priority: row.priority as Task['priority'],
    owner: row.owner as string,
    dueDate: row.dueDate as string | null,
    createdAt: row.createdAt as string,
    updatedAt: row.updatedAt as string,
  };
}

export class FlowDeskDatabase {
  readonly connection: DatabaseSync;
  private readonly now: () => Date;

  constructor(path = databasePath(), options: DatabaseOptions = {}) {
    if (path !== ':memory:') mkdirSync(dirname(resolve(path)), { recursive: true });
    this.connection = new DatabaseSync(path);
    this.now = options.now ?? runtimeNow;
    try {
      this.connection.exec('PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;');
      if (path !== ':memory:') this.connection.exec('PRAGMA journal_mode = WAL;');
      this.transaction(() => {
        this.connection.exec(schema);
        const initialized = this.connection.prepare("SELECT value FROM metadata WHERE key = 'initialized'").get();
        if (!initialized) {
          if (options.seed !== false) {
            seedDatabase(this.connection);
          } else {
            this.connection.exec("INSERT INTO settings (id, defaultSort, showCompleted) VALUES (1, 'createdAt', 1)");
          }
          this.connection.exec("INSERT INTO metadata (key, value) VALUES ('initialized', '1')");
        }
      });
    } catch (error) {
      this.connection.close();
      throw error;
    }
  }

  close(): void {
    this.connection.close();
  }

  private timestamp(): string {
    return this.now().toISOString();
  }

  private transaction<T>(operation: () => T): T {
    this.connection.exec('BEGIN IMMEDIATE');
    try {
      const result = operation();
      this.connection.exec('COMMIT');
      return result;
    } catch (error) {
      this.connection.exec('ROLLBACK');
      throw error;
    }
  }

  listProjects(): Project[] {
    return this.connection.prepare('SELECT * FROM projects ORDER BY createdAt, id').all().map(projectFromRow);
  }

  getProject(id: string): Project {
    const row = this.connection.prepare('SELECT * FROM projects WHERE id = ?').get(id);
    return row ? projectFromRow(row) : notFound('Project');
  }

  createProject(input: CreateProject): Project {
    const project: Project = {
      ...input,
      id: `project-${randomUUID()}`,
      archived: false,
      createdAt: this.timestamp(),
    };
    this.connection.prepare(`INSERT INTO projects (id, name, description, archived, createdAt)
      VALUES (?, ?, ?, 0, ?)`).run(project.id, project.name, project.description, project.createdAt);
    return project;
  }

  updateProject(id: string, input: PatchProject): Project {
    return this.transaction(() => {
      const project = { ...this.getProject(id), ...input };
      this.connection.prepare('UPDATE projects SET name = ?, description = ?, archived = ? WHERE id = ?')
        .run(project.name, project.description, Number(project.archived), id);
      return project;
    });
  }

  private checkAssignment(projectId: string, existingProjectId?: string): void {
    const row = this.connection.prepare('SELECT * FROM projects WHERE id = ?').get(projectId);
    if (!row) {
      throw new ApiError(400, 'INVALID_REQUEST', 'The selected project does not exist.');
    }
    if (row.archived === 1 && projectId !== existingProjectId) {
      throw new ApiError(400, 'INVALID_REQUEST', 'New tasks cannot be assigned to an archived project.');
    }
  }

  getTask(id: string): Task {
    const row = this.connection.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
    return row ? taskFromRow(row) : notFound('Task');
  }

  listTasks(query: TaskQuery): Task[] {
    const conditions: string[] = [];
    const values: string[] = [];
    if (query.search) {
      // LIKE metacharacters are escaped so user searches remain literal.
      const escaped = query.search.replace(/[\\%_]/g, '\\$&');
      conditions.push("(title LIKE ? ESCAPE '\\' OR description LIKE ? ESCAPE '\\' OR owner LIKE ? ESCAPE '\\')");
      values.push(`%${escaped}%`, `%${escaped}%`, `%${escaped}%`);
    }
    for (const field of ['projectId', 'status', 'priority'] as const) {
      if (query[field]) {
        conditions.push(`${field} = ?`);
        values.push(query[field]);
      }
    }
    if (query.showCompleted === false) conditions.push("status != 'completed'");
    const sort = query.sort ?? this.getSettings().defaultSort;
    const sortExpressions = {
      createdAt: 'createdAt',
      updatedAt: 'updatedAt',
      title: 'title COLLATE NOCASE',
      dueDate: 'dueDate',
      priority: "CASE priority WHEN 'low' THEN 0 WHEN 'medium' THEN 1 ELSE 2 END",
      status: "CASE status WHEN 'todo' THEN 0 WHEN 'in_progress' THEN 1 ELSE 2 END",
      owner: 'owner COLLATE NOCASE',
    };
    // Both interpolated fragments come from closed allowlists, never raw request input.
    const direction = query.order === 'desc' ? 'DESC' : 'ASC';
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const nullOrder = sort === 'dueDate' ? 'dueDate IS NULL ASC, ' : '';
    return this.connection.prepare(`SELECT * FROM tasks ${where}
      ORDER BY ${nullOrder}${sortExpressions[sort]} ${direction}, id ASC`).all(...values).map(taskFromRow);
  }

  private recordActivity(task: Task, action: string, timestamp: string): void {
    this.connection.prepare('INSERT INTO activity (id, taskId, title, action, createdAt) VALUES (?, ?, ?, ?, ?)')
      .run(`activity-${randomUUID()}`, task.id, task.title, action, timestamp);
  }

  createTask(input: CreateTask): Task {
    return this.transaction(() => {
      this.checkAssignment(input.projectId);
      const timestamp = this.timestamp();
      const task: Task = { ...input, id: `task-${randomUUID()}`, createdAt: timestamp, updatedAt: timestamp };
      this.connection.prepare(`INSERT INTO tasks
        (id, title, description, projectId, status, priority, owner, dueDate, createdAt, updatedAt)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(task.id, task.title, task.description, task.projectId,
        task.status, task.priority, task.owner, task.dueDate, task.createdAt, task.updatedAt);
      this.recordActivity(task, 'created', timestamp);
      return task;
    });
  }

  updateTask(id: string, input: PatchTask): Task {
    return this.transaction(() => {
      const existing = this.getTask(id);
      if (input.projectId !== undefined) this.checkAssignment(input.projectId, existing.projectId);
      const task = { ...existing, ...input, updatedAt: this.timestamp() };
      this.connection.prepare(`UPDATE tasks SET title = ?, description = ?, projectId = ?, status = ?,
        priority = ?, owner = ?, dueDate = ?, updatedAt = ? WHERE id = ?`)
        .run(task.title, task.description, task.projectId, task.status, task.priority, task.owner,
          task.dueDate, task.updatedAt, id);
      this.recordActivity(task, 'updated', task.updatedAt);
      return task;
    });
  }

  deleteTask(id: string): void {
    this.transaction(() => {
      const task = this.getTask(id);
      this.recordActivity(task, 'deleted', this.timestamp());
      // The title snapshot remains available after ON DELETE SET NULL removes the live reference.
      this.connection.prepare('DELETE FROM tasks WHERE id = ?').run(id);
    });
  }

  getSettings(): Settings {
    const row = this.connection.prepare('SELECT defaultSort, showCompleted FROM settings WHERE id = 1').get()!;
    return { defaultSort: row.defaultSort as Settings['defaultSort'], showCompleted: row.showCompleted === 1 };
  }

  updateSettings(input: PatchSettings): Settings {
    return this.transaction(() => {
      const settings = { ...this.getSettings(), ...input };
      this.connection.prepare('UPDATE settings SET defaultSort = ?, showCompleted = ? WHERE id = 1')
        .run(settings.defaultSort, Number(settings.showCompleted));
      return settings;
    });
  }

  dashboard(): Dashboard {
    const today = this.timestamp().slice(0, 10);
    const counts = this.connection.prepare(`SELECT COUNT(*) AS total,
      COALESCE(SUM(status = 'in_progress'), 0) AS inProgress,
      COALESCE(SUM(status = 'completed'), 0) AS completed,
      COALESCE(SUM(status != 'completed' AND dueDate < ?), 0) AS overdue FROM tasks`).get(today)!;
    const byProject = this.connection.prepare(`SELECT p.id AS projectId, p.name, COUNT(t.id) AS count
      FROM projects p LEFT JOIN tasks t ON t.projectId = p.id
      GROUP BY p.id ORDER BY p.createdAt, p.id`).all();
    const recentActivity = this.connection.prepare(`SELECT id, taskId, title, action, createdAt
      FROM activity ORDER BY createdAt DESC, sequence DESC LIMIT 10`).all();
    return {
      total: Number(counts.total),
      inProgress: Number(counts.inProgress),
      completed: Number(counts.completed),
      overdue: Number(counts.overdue),
      byProject: byProject.map((row) => ({
        projectId: row.projectId as string, name: row.name as string, count: Number(row.count),
      })),
      recentActivity: recentActivity.map((row) => ({
        id: row.id as string, taskId: row.taskId as string | null, title: row.title as string,
        action: row.action as string, createdAt: row.createdAt as string,
      })),
    };
  }
}

export function openDatabase(path = databasePath(), options: DatabaseOptions = {}): FlowDeskDatabase {
  return new FlowDeskDatabase(path, options);
}

export function resetDatabase(path = databasePath(), options: { force?: boolean } = {}): FlowDeskDatabase {
  if (path !== ':memory:' && existsSync(path) && !options.force) {
    throw new Error('Database already exists. Pass --force to clear it and restore the demo data.');
  }
  const database = openDatabase(path);
  try {
    database.connection.exec('BEGIN IMMEDIATE');
    database.connection.exec('DELETE FROM activity; DELETE FROM tasks; DELETE FROM projects; DELETE FROM settings;');
    seedDatabase(database.connection);
    database.connection.exec('COMMIT');
    return database;
  } catch (error) {
    database.connection.exec('ROLLBACK');
    database.close();
    throw error;
  }
}
