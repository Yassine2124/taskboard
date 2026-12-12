import { createApp } from './app.js';
import { env } from './config/env.js';
import { logger } from './lib/logger.js';

const app = createApp();

const server = app.listen(env.PORT, () => {
  logger.info(`API démarré sur http://localhost:${env.PORT}`);
});

function shutdown(signal: string) {
  logger.info(`${signal} recu, arret en cours`);
  server.close(() => {
    logger.info('Server arreté');
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref();
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
