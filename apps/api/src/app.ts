import expxress from 'express';
import { requestLogger } from './middlewares/request-logger.js';
import { healthRouter } from './modules/health/health.route.js';
import { notFound } from './middlewares/not-found.js';
import { errorHandler } from './middlewares/error-handler.js';
export function createApp() {
  const app = expxress();
  app.use(requestLogger);
  app.use(expxress.json());
  const api = expxress.Router();
  api.use('/health', healthRouter);

  app.use('/api/v1', api);
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
