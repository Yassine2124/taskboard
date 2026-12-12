import { RequestHandler } from 'express';
import { AppError } from '../lib/app-error.js';

export const notFound: RequestHandler = (req) => {
  throw new AppError(404, 'NOT_FOUND', `Route introuvable: ${req.method} ${req.path}`);
};
