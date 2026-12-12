import { pinoHttp } from 'pino-http';
import { logger } from '../lib/logger.js';
// Écrit une ligne de journal par requête (méthode, URL, statut, durée) et ajoute `req.log`.
export const requestLogger = pinoHttp({
  logger,
  // On ne garde que l'essentiel : par défaut, tous les en-têtes seraient journalisés,
  // y compris le cookie de session , qui ne doit jamais se retrouver dans les journaux.
  serializers: {
    req: (req) => ({ method: req.method, url: req.url }),
    res: (res) => ({ statusCode: res.statusCode }),
  },
});
