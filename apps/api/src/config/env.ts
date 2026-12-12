import { existsSync } from 'node:fs';
import { z } from 'zod';

if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
});
const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  console.error('Configuration invalide');
  console.error(z.prettifyError(parsed.error));
  process.exit(1);
}

export const env = parsed.data;
