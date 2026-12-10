import { randomUUID } from 'node:crypto';
import { mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../src/backend/app.js';
import { openDatabase, resetDatabase, runtimeNow } from '../src/backend/database.js';
import type { FlowDeskDatabase } from '../src/backend/database.js';
import type { Task } from '../src/shared/types.js';
import { owners, seedProjects, seedTasks, seedTimestamp } from '../fixtures/seed.js';

const now = '2026-01-15T12:00:00.000Z';
const validTask = { title: 'Validate release flow', projectId: 'project-001' };
let database: FlowDeskDatabase;
let app: ReturnType<typeof createApp>;
const directories: string[] = [];

function persistentPath(): string {
  const directory = resolve('tests', `.runtime-${randomUUID()}`);
  mkdirSync(directory, { recursive: true });
  directories.push(directory);
  return resolve(directory, 'flowdesk.sqlite');
}

function assertError(response: request.Response, status: number, code: string): void {
  expect(response.status).toBe(status);
  expect(response.body).toEqual({ error: { code, message: expect.any(String) } });
  expect(response.body.error.message.length).toBeGreaterThan(0);
}

beforeEach(() => {
  database = openDatabase(':memory:', { now: () => new Date(now) });
  app = createApp({ database });
});

afterEach(() => {
  database.close();
  for (const directory of directories.splice(0)) rmSync(directory, { recursive: true, force: true });
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

describe('initialization and persistence', () => {
  it('seeds the exact five projects and forty deterministic tasks with six owners', async () => {
    const projects = await request(app).get('/api/projects');
    const tasks = await request(app).get('/api/tasks');
    expect(projects.body.projects).toEqual(seedProjects);
    expect(tasks.body.tasks).toEqual(seedTasks);
    expect(new Set(tasks.body.tasks.map((task: Task) => task.owner))).toEqual(new Set(owners));
  });

  it('persists mutations and settings without reseeding deleted tasks on reopen', () => {
    const path = persistentPath();
    const first = openDatabase(path);
    first.deleteTask('task-001');
    first.updateProject('project-001', { name: 'Persisted project' });
    first.updateSettings({ defaultSort: 'title', showCompleted: false });
    first.close();
    const reopened = openDatabase(path);
    try {
      expect(reopened.listTasks({ order: 'asc' })).toHaveLength(39);
      expect(reopened.getProject('project-001').name).toBe('Persisted project');
      expect(reopened.getSettings()).toEqual({ defaultSort: 'title', showCompleted: false });
    } finally { reopened.close(); }
  });

  it('refuses destructive reset unless force is explicitly supplied', () => {
    const path = persistentPath();
    const first = openDatabase(path);
    first.deleteTask('task-001');
    first.close();
    expect(() => resetDatabase(path)).toThrow('--force');
    const unchanged = openDatabase(path);
    expect(unchanged.listTasks({ order: 'asc' })).toHaveLength(39);
    unchanged.close();
    const reset = resetDatabase(path, { force: true });
    expect(reset.listTasks({ order: 'asc' })).toHaveLength(40);
    expect(reset.dashboard().recentActivity).toHaveLength(10);
    reset.close();
  });

  it('uses the environment clock and rejects an invalid configured clock', () => {
    vi.stubEnv('FLOWDESK_NOW', '2026-02-01T10:00:00.000Z');
    expect(runtimeNow().toISOString()).toBe('2026-02-01T10:00:00.000Z');
    vi.stubEnv('FLOWDESK_NOW', 'not-a-date');
    expect(() => runtimeNow()).toThrow('FLOWDESK_NOW');
  });
});

describe('projects', () => {
  it('includes archived projects so existing assignments can be displayed', async () => {
    const response = await request(app).get('/api/projects');
    expect(response.status).toBe(200);
    expect(response.body.projects).toHaveLength(5);
    expect(response.body.projects.find((project: { id: string }) => project.id === 'project-005').archived).toBe(true);
  });

  it('creates a project with a prefixed UUID, trimmed name, and fixed runtime timestamp', async () => {
    const response = await request(app).post('/api/projects').send({ name: '  Launch planning  ' });
    expect(response.status).toBe(201);
    expect(response.body.project).toEqual({
      id: expect.stringMatching(/^project-[0-9a-f-]{36}$/), name: 'Launch planning',
      description: '', archived: false, createdAt: now,
    });
    expect(database.listProjects()).toHaveLength(6);
  });

  it('rejects whitespace project names without writing a project', async () => {
    assertError(await request(app).post('/api/projects').send({ name: ' \t ' }), 400, 'INVALID_REQUEST');
    expect(database.listProjects()).toHaveLength(5);
  });

  it('rejects unknown project properties and client-supplied identity', async () => {
    assertError(await request(app).post('/api/projects').send({ name: 'Launch', id: 'project-099' }), 400, 'INVALID_REQUEST');
  });

  it('patches name, description, and archive state while preserving creation time', async () => {
    const response = await request(app).patch('/api/projects/project-001')
      .send({ name: 'Renamed', description: 'Updated scope', archived: true });
    expect(response.status).toBe(200);
    expect(response.body.project).toEqual({
      ...seedProjects[0], name: 'Renamed', description: 'Updated scope', archived: true,
    });
  });

  it('distinguishes malformed project identifiers from missing projects', async () => {
    assertError(await request(app).patch('/api/projects/garbage').send({ archived: true }), 400, 'INVALID_REQUEST');
    assertError(await request(app).patch('/api/projects/project-999').send({ archived: true }), 404, 'NOT_FOUND');
  });
});

describe('task creation and editing', () => {
  it('includes completed tasks by default even if settings prefer hiding them', async () => {
    database.updateSettings({ showCompleted: false });
    const response = await request(app).get('/api/tasks');
    expect(response.body.tasks).toHaveLength(40);
    expect(response.body.tasks.some((task: Task) => task.status === 'completed')).toBe(true);
  });

  it('creates a task with documented defaults and a real activity event', async () => {
    const response = await request(app).post('/api/tasks').send(validTask);
    expect(response.status).toBe(201);
    expect(response.body.task).toEqual({
      ...validTask, id: expect.stringMatching(/^task-[0-9a-f-]{36}$/), description: '', status: 'todo',
      priority: 'medium', owner: 'Unassigned', dueDate: null, createdAt: now, updatedAt: now,
    });
    expect(database.dashboard().recentActivity[0]).toMatchObject({
      taskId: response.body.task.id, title: validTask.title, action: 'created', createdAt: now,
    });
  });

  it('accepts all mutable creation fields and a valid leap date', async () => {
    const fields = {
      ...validTask, title: '  Leap day review  ', description: 'Review calendar logic',
      status: 'in_progress', priority: 'high', owner: '  Taylor Kim ', dueDate: '2028-02-29',
    };
    const response = await request(app).post('/api/tasks').send(fields);
    expect(response.status).toBe(201);
    expect(response.body.task).toMatchObject({ ...fields, title: 'Leap day review', owner: 'Taylor Kim' });
  });

  it('rejects empty task titles and owners without creating tasks', async () => {
    for (const fields of [{ title: '  ' }, { owner: '' }]) {
      assertError(await request(app).post('/api/tasks').send({ ...validTask, ...fields }), 400, 'INVALID_REQUEST');
    }
    expect(database.listTasks({ order: 'asc' })).toHaveLength(40);
  });

  it.each(['2026-02-29', '2026-04-31', '2026-13-01', '2026-1-05'])(
    'rejects invalid calendar date %s instead of normalizing it', async (dueDate) => {
      assertError(await request(app).post('/api/tasks').send({ ...validTask, dueDate }), 400, 'INVALID_REQUEST');
    },
  );

  it('rejects invalid status, priority, field types, and unknown properties', async () => {
    for (const fields of [{ status: 'done' }, { priority: 'urgent' }, { description: null }, { selected: true }]) {
      assertError(await request(app).post('/api/tasks').send({ ...validTask, ...fields }), 400, 'INVALID_REQUEST');
    }
  });

  it('rejects missing project references and new assignments to archived projects', async () => {
    for (const projectId of ['project-999', 'project-005']) {
      assertError(await request(app).post('/api/tasks').send({ ...validTask, projectId }), 400, 'INVALID_REQUEST');
    }
    expect(database.dashboard().total).toBe(40);
  });

  it('patches every mutable field and preserves task identity and creation time', async () => {
    const fields = {
      title: 'Changed release', description: 'Changed description', projectId: 'project-002',
      status: 'completed', priority: 'high', owner: 'Casey Patel', dueDate: null,
    };
    const response = await request(app).patch('/api/tasks/task-001').send(fields);
    expect(response.status).toBe(200);
    expect(response.body.task).toEqual({ ...seedTasks[0], ...fields, updatedAt: now });
    expect(database.dashboard().recentActivity[0]).toMatchObject({ taskId: 'task-001', action: 'updated', title: fields.title });
  });

  it('uses the advancing runtime clock for updatedAt without altering createdAt', async () => {
    const advanced = openDatabase(':memory:', { now: () => new Date('2026-01-20T14:30:00.000Z') });
    try {
      const response = await request(createApp({ database: advanced })).patch('/api/tasks/task-001').send({ title: 'Later edit' });
      expect(response.body.task.createdAt).toBe(seedTimestamp);
      expect(response.body.task.updatedAt).toBe('2026-01-20T14:30:00.000Z');
    } finally { advanced.close(); }
  });

  it('allows retaining an archived assignment but rejects moving another task into it', async () => {
    const retained = await request(app).patch('/api/tasks/task-005').send({ projectId: 'project-005', title: 'Archived follow-up' });
    expect(retained.status).toBe(200);
    assertError(await request(app).patch('/api/tasks/task-001').send({ projectId: 'project-005' }), 400, 'INVALID_REQUEST');
    expect(database.getTask('task-001').projectId).toBe('project-001');
  });

  it('rejects empty patches and changes to immutable task fields', async () => {
    for (const fields of [{}, { createdAt: now }, { id: 'task-099' }]) {
      assertError(await request(app).patch('/api/tasks/task-001').send(fields), 400, 'INVALID_REQUEST');
    }
    assertError(await request(app).patch('/api/projects/project-001').send({}), 400, 'INVALID_REQUEST');
  });

  it('distinguishes malformed task identifiers from missing tasks', async () => {
    assertError(await request(app).patch('/api/tasks/not-an-id').send({ title: 'Change' }), 400, 'INVALID_REQUEST');
    assertError(await request(app).patch('/api/tasks/task-999').send({ title: 'Change' }), 404, 'NOT_FOUND');
  });

  it('deletes tasks with 204 and preserves deleted activity with a null live reference', async () => {
    const response = await request(app).delete('/api/tasks/task-001');
    expect(response.status).toBe(204);
    expect(response.text).toBe('');
    expect(database.dashboard().total).toBe(39);
    expect(database.dashboard().recentActivity[0]).toMatchObject({
      taskId: null, title: seedTasks[0].title, action: 'deleted',
    });
    assertError(await request(app).delete('/api/tasks/task-001'), 404, 'NOT_FOUND');
    assertError(await request(app).delete('/api/tasks/bad-id'), 400, 'INVALID_REQUEST');
  });

  it('rolls back task edits when the corresponding activity write fails', async () => {
    database.connection.exec(`CREATE TRIGGER reject_activity BEFORE INSERT ON activity
      BEGIN SELECT RAISE(FAIL, 'activity unavailable'); END;`);
    const response = await request(app).patch('/api/tasks/task-001').send({ title: 'Must not persist' });
    assertError(response, 500, 'INTERNAL_ERROR');
    expect(database.getTask('task-001')).toEqual(seedTasks[0]);
    expect(database.dashboard().recentActivity[0].taskId).toBe('task-040');
  });
});

describe('task querying', () => {
  it('combines project, status, and priority filters using AND', async () => {
    const response = await request(app).get('/api/tasks').query({ projectId: 'project-001', status: 'todo', priority: 'low' });
    const expected = seedTasks.filter((task) => task.projectId === 'project-001' && task.status === 'todo' && task.priority === 'low');
    expect(response.body.tasks).toEqual(expected);
    expect(expected.length).toBeGreaterThan(0);
  });

  it('searches title, description, and owner case-insensitively without broadening literal wildcards', async () => {
    for (const search of ['ONBOARDING', 'coordinate', 'alex chen']) {
      const response = await request(app).get('/api/tasks').query({ search });
      const expected = seedTasks.filter((task) => `${task.title} ${task.description} ${task.owner}`.toLowerCase().includes(search.toLowerCase()));
      expect(response.body.tasks).toEqual(expected);
    }
    const literal = await request(app).get('/api/tasks').query({ search: '%_' });
    expect(literal.body.tasks).toEqual([]);
  });

  it('explicitly hides or includes completed tasks', async () => {
    const hidden = await request(app).get('/api/tasks?showCompleted=false');
    expect(hidden.body.tasks).toHaveLength(27);
    expect(hidden.body.tasks.every((task: Task) => task.status !== 'completed')).toBe(true);
    expect((await request(app).get('/api/tasks?showCompleted=true')).body.tasks).toHaveLength(40);
  });

  it('sorts titles both ways with stable identifier tie-breaking', async () => {
    await request(app).patch('/api/tasks/task-002').send({ title: seedTasks[0].title });
    const asc = (await request(app).get('/api/tasks?sort=title&order=asc')).body.tasks as Task[];
    const desc = (await request(app).get('/api/tasks?sort=title&order=desc')).body.tasks as Task[];
    expect(asc.map((task) => task.title)).toEqual(asc.map((task) => task.title).sort((a, b) => a.localeCompare(b)));
    expect(desc.map((task) => task.title)).toEqual(desc.map((task) => task.title).sort((a, b) => b.localeCompare(a)));
    expect(asc.filter((task) => task.title === seedTasks[0].title).map((task) => task.id)).toEqual(['task-001', 'task-002']);
  });

  it('sorts semantic priority order rather than alphabetic order', async () => {
    const asc = (await request(app).get('/api/tasks?sort=priority')).body.tasks as Task[];
    const desc = (await request(app).get('/api/tasks?sort=priority&order=desc')).body.tasks as Task[];
    expect(asc[0].priority).toBe('low');
    expect(asc.at(-1)?.priority).toBe('high');
    expect(desc[0].priority).toBe('high');
    expect(desc.at(-1)?.priority).toBe('low');
    const rank = { low: 0, medium: 1, high: 2 };
    expect(asc.map((task) => rank[task.priority])).toEqual(asc.map((task) => rank[task.priority]).sort());
  });

  it('sorts undated tasks last in either direction', async () => {
    await request(app).patch('/api/tasks/task-001').send({ dueDate: null });
    for (const order of ['asc', 'desc']) {
      const tasks = (await request(app).get(`/api/tasks?sort=dueDate&order=${order}`)).body.tasks as Task[];
      expect(tasks.at(-1)?.id).toBe('task-001');
      const dates = tasks.slice(0, -1).map((task) => task.dueDate!);
      expect(dates).toEqual([...dates].sort((a, b) => order === 'asc' ? a.localeCompare(b) : b.localeCompare(a)));
    }
  });

  it('rejects unknown, duplicate, malformed and injection-like query arguments', async () => {
    for (const query of ['sort=title;DROP TABLE tasks', 'order=sideways', 'showCompleted=0', 'status=todo&status=completed', 'selected=true', 'projectId=oops']) {
      assertError(await request(app).get(`/api/tasks?${query}`), 400, 'INVALID_REQUEST');
    }
    expect(database.dashboard().total).toBe(40);
  });

  it('supports chronological, owner, and workflow status sorts with deterministic ties', async () => {
    const statusRank = { todo: 0, in_progress: 1, completed: 2 };
    for (const sort of ['createdAt', 'updatedAt', 'owner', 'status'] as const) {
      const tasks = (await request(app).get(`/api/tasks?sort=${sort}&order=desc`)).body.tasks as Task[];
      const expected = [...seedTasks].sort((a, b) => {
        const compared = sort === 'status'
          ? statusRank[b.status] - statusRank[a.status]
          : b[sort].localeCompare(a[sort]);
        return compared || a.id.localeCompare(b.id);
      });
      expect(tasks).toEqual(expected);
    }
  });
});

describe('dashboard and settings', () => {
  it('returns raw dashboard totals, project counts, and deterministic recent activity', async () => {
    const response = await request(app).get('/api/dashboard');
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ total: 40, inProgress: 13, completed: 13 });
    expect(response.body.byProject).toHaveLength(5);
    expect(response.body.byProject.every((project: { count: number }) => project.count === 8)).toBe(true);
    expect(response.body.recentActivity).toHaveLength(10);
    expect(response.body.recentActivity[0]).toMatchObject({ taskId: 'task-040', action: 'created', createdAt: seedTimestamp });
    expect(response.body.dashboard).toBeUndefined();
  });

  it('counts overdue tasks strictly before today and excludes completed and undated tasks', async () => {
    const baseline = seedTasks.filter((task) => task.status !== 'completed' && task.dueDate! < '2026-01-15').length;
    expect((await request(app).get('/api/dashboard')).body.overdue).toBe(baseline);
    await request(app).patch('/api/tasks/task-001').send({ dueDate: '2026-01-15' });
    expect(database.dashboard().overdue).toBe(baseline - 1);
    await request(app).patch('/api/tasks/task-001').send({ dueDate: null });
    expect(database.dashboard().overdue).toBe(baseline - 1);
    await request(app).patch('/api/tasks/task-002').send({ status: 'completed' });
    expect(database.dashboard().overdue).toBe(baseline - 2);
  });

  it('updates raw settings partially and uses defaultSort when query sort is absent', async () => {
    expect((await request(app).get('/api/settings')).body).toEqual({ defaultSort: 'createdAt', showCompleted: true });
    const response = await request(app).patch('/api/settings').send({ defaultSort: 'title' });
    expect(response.body).toEqual({ defaultSort: 'title', showCompleted: true });
    expect((await request(app).get('/api/tasks')).body).toEqual((await request(app).get('/api/tasks?sort=title')).body);
    expect((await request(app).patch('/api/settings').send({ showCompleted: false })).body)
      .toEqual({ defaultSort: 'title', showCompleted: false });
  });

  it('rejects invalid settings values, unknown properties, and empty patches', async () => {
    for (const fields of [{}, { defaultSort: 'bogus' }, { showCompleted: 'false' }, { theme: 'dark' }]) {
      assertError(await request(app).patch('/api/settings').send(fields), 400, 'INVALID_REQUEST');
    }
    expect(database.getSettings()).toEqual({ defaultSort: 'createdAt', showCompleted: true });
  });
});

describe('HTTP boundaries and production hosting', () => {
  it('serves a minimal health response', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
    expect(response.headers['x-powered-by']).toBeUndefined();
  });

  it('returns JSON errors for malformed JSON and oversized bodies', async () => {
    assertError(await request(app).post('/api/tasks').set('Content-Type', 'application/json').send('{"title":'), 400, 'INVALID_REQUEST');
    assertError(await request(app).post('/api/tasks').send({ ...validTask, description: 'x'.repeat(110000) }), 400, 'INVALID_REQUEST');
  });

  it('rejects absent, array, and non-JSON request bodies without crashing', async () => {
    assertError(await request(app).post('/api/tasks'), 400, 'INVALID_REQUEST');
    assertError(await request(app).post('/api/tasks').send([validTask]), 400, 'INVALID_REQUEST');
    assertError(await request(app).post('/api/tasks').set('Content-Type', 'text/plain').send('not JSON'), 400, 'INVALID_REQUEST');
    expect((await request(app).get('/api/health')).status).toBe(200);
  });

  it('returns JSON 404 for unimplemented endpoints and unsupported methods', async () => {
    for (const path of ['/api/unknown', '/api/tasks/bulk', '/api/tasks/task-001']) {
      assertError(await request(app).get(path).set('Accept', 'text/html'), 404, 'NOT_FOUND');
    }
    assertError(await request(app).put('/api/settings').send({}), 404, 'NOT_FOUND');
  });

  it('redacts internal failures while providing an optional error reporting hook', async () => {
    const onError = vi.fn();
    const failing = createApp({ database, onError });
    vi.spyOn(database, 'listProjects').mockImplementation(() => { throw new Error('private database details'); });
    const response = await request(failing).get('/api/projects');
    assertError(response, 500, 'INTERNAL_ERROR');
    expect(response.text).not.toContain('private database details');
    expect(onError).toHaveBeenCalledOnce();
  });

  it('serves static assets and SPA deep links without intercepting API 404 responses', async () => {
    const hosted = createApp({ database, publicDir: resolve('fixtures', 'public') });
    const asset = await request(hosted).get('/asset.js');
    expect(asset.status).toBe(200);
    expect(asset.text).toContain('flowdeskFixture');
    const deepLink = await request(hosted).get('/projects/project-001').set('Accept', 'text/html');
    expect(deepLink.status).toBe(200);
    expect(deepLink.text).toContain('FlowDesk SPA fixture');
    assertError(await request(hosted).get('/api/missing').set('Accept', 'text/html'), 404, 'NOT_FOUND');
    assertError(await request(hosted).get('/missing').set('Accept', 'application/json'), 404, 'NOT_FOUND');
  });
});
