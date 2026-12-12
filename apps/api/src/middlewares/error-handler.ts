import type { ApiErrorBody } from '@taskboard/shared';
import type { ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import { env } from '../config/env.js';
import { AppError } from '../lib/app-error.js';
// Seul endroit de l'API qui transforme une erreur en réponse HTTP.
// Express reconnaît un gestionnaire d'erreurs à ses quatre paramètres : `_next` doit rester.
export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  let status = 500;
  let body: ApiErrorBody;
  if (err instanceof AppError) {
    status = err.status;
    body = { error: { code: err.code, message: err.message, details: err.details } };
  } else if (err instanceof ZodError) {
    status = 400;
    const details = err.issues.map((issue) => ({
      path: issue.path.join('.'),
      message: issue.message,
    }));
    body = { error: { code: 'VALIDATION_ERROR', message: 'Requête invalide', details } };
  } else if (err instanceof Error && 'status' in err && err.status === 400) {
    // Erreur levée par express.json() quand le corps n'est pas du JSON valide
    status = 400;
    body = { error: { code: 'BAD_REQUEST', message: 'Corps de requête illisible' } };
  } else {
    // Erreur imprévue : on la journalise en entier, mais on ne montre aucun détail en production
    req.log.error(err);
    const message =
      env.NODE_ENV !== 'production' && err instanceof Error
        ? err.message
        : 'Erreur interne du serveur';
    body = { error: { code: 'INTERNAL_ERROR', message } };
  }
  res.status(status).json(body);
};
