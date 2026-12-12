import type { HelthResponse } from '@taskboard/shared';
import { Router } from 'express';
export const healthRouter = Router();
healthRouter.get('/', (_req, res) => {
  const body: HelthResponse = { status: 'ok' };
  res.json(body);
});
