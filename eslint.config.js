import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import { defineConfig } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
  js.configs.recommended,
  stylistic.configs.customize({ semi: true, arrowParens: true, braceStyle: '1tbs' }),
  // build.mjs also holds the callbacks that Playwright runs in the page.
  { files: ['build.mjs'], languageOptions: { globals: { ...globals.node, ...globals.browser } } },
]);
