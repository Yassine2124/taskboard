import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import tseslint from 'typescript-eslint';
export default defineConfig(
  globalIgnores(['**/node_modules/', '**/dist/', '**/generated/', '**/coverage/']),
  {
    files: ['**/*.{js,ts,tsx}'],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    rules: {
      // Un paramètre volontairement inutilisé se nomme avec un tiret bas : _req, _next...
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
  // Toujours en dernier : désactive les règles ESLint qui feraient doublon avec Prettier
  prettier,
);
