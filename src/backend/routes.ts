import { Router } from 'express';
import type { FlowDeskDatabase } from './database.js';
import {
  createProjectSchema, createTaskSchema, patchProjectSchema, patchSettingsSchema,
  patchTaskSchema, projectIdSchema, taskIdSchema, taskQuerySchema,
} from './validation.js';

export function apiRoutes(database: FlowDeskDatabase): Router {
  const router = Router();

  router.get('/health', (_request, response) => {
    response.json({ status: 'ok' });
  });

  router.get('/projects', (_request, response) => {
    response.json({ projects: database.listProjects() });
  });

  router.post('/projects', (request, response) => {
    const project = database.createProject(createProjectSchema.parse(request.body));
    response.status(201).json({ project });
  });

  router.patch('/projects/:id', (request, response) => {
    const id = projectIdSchema.parse(request.params.id);
    const project = database.updateProject(id, patchProjectSchema.parse(request.body));
    response.json({ project });
  });

  router.get('/tasks', (request, response) => {
    response.json({ tasks: database.listTasks(taskQuerySchema.parse(request.query)) });
  });

  router.post('/tasks', (request, response) => {
    const task = database.createTask(createTaskSchema.parse(request.body));
    response.status(201).json({ task });
  });

  router.patch('/tasks/:id', (request, response) => {
    const id = taskIdSchema.parse(request.params.id);
    const task = database.updateTask(id, patchTaskSchema.parse(request.body));
    response.json({ task });
  });

  router.delete('/tasks/:id', (request, response) => {
    database.deleteTask(taskIdSchema.parse(request.params.id));
    response.status(204).end();
  });

  router.get('/dashboard', (_request, response) => {
    response.json(database.dashboard());
  });

  router.get('/settings', (_request, response) => {
    response.json(database.getSettings());
  });

  router.patch('/settings', (request, response) => {
    response.json(database.updateSettings(patchSettingsSchema.parse(request.body)));
  });

  return router;
}
