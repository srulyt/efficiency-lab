import express from 'express';
import type { ErrorRequestHandler } from 'express';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { ZodError } from 'zod';
import { openDatabase } from './database.js';
import type { FlowDeskDatabase } from './database.js';
import { ApiError } from './errors.js';
import { apiRoutes } from './routes.js';

export interface AppOptions {
  database?: FlowDeskDatabase;
  publicDir?: string;
  onError?: (error: unknown) => void;
}

export function createApp(options: AppOptions = {}) {
  const database = options.database ?? openDatabase();
  const app = express();
  app.disable('x-powered-by');
  app.locals.database = database;
  app.use('/api', express.json({ limit: '100kb', strict: true }));
  app.use('/api', apiRoutes(database));
  app.use('/api', (_request, _response, next) => {
    next(new ApiError(404, 'NOT_FOUND', 'API route not found.'));
  });

  if (options.publicDir) {
    const publicDir = resolve(options.publicDir);
    app.use(express.static(publicDir));
    // Express 5 requires a named wildcard; a regex also includes the root route.
    app.get(/.*/, (request, response, next) => {
      if (!request.accepts('html') || !existsSync(resolve(publicDir, 'index.html'))) return next();
      response.sendFile(resolve(publicDir, 'index.html'));
    });
  }

  app.use((_request, response) => {
    response.status(404).json({ error: { code: 'NOT_FOUND', message: 'Route not found.' } });
  });

  const handleError: ErrorRequestHandler = (error: unknown, _request, response, next) => {
    if (response.headersSent) return next(error);
    if (error instanceof ZodError) {
      response.status(400).json({
        error: { code: 'INVALID_REQUEST', message: error.issues.map((issue) => issue.message).join(' ') },
      });
      return;
    }
    if (error instanceof ApiError) {
      response.status(error.status).json({ error: { code: error.code, message: error.message } });
      return;
    }
    const type = typeof error === 'object' && error !== null && 'type' in error ? error.type : undefined;
    if (type === 'entity.parse.failed' || type === 'entity.too.large' || type === 'charset.unsupported'
      || type === 'encoding.unsupported' || error instanceof URIError) {
      response.status(400).json({ error: { code: 'INVALID_REQUEST', message: 'Invalid JSON request body or URL.' } });
      return;
    }
    options.onError?.(error);
    response.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'An unexpected error occurred.' } });
  };
  app.use(handleError);
  return app;
}
