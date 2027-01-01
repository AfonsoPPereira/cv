import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import { defineConfig } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
  js.configs.recommended,
  stylistic.configs.customize({ semi: true, arrowParens: true, braceStyle: '1tbs' }),
  {
    rules: {
      // For each pair of statements, the last entry that matches wins.
      '@stylistic/padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: ['import', 'const', 'let', 'block-like', 'multiline-expression'], next: '*' },
        { blankLine: 'always', prev: '*', next: ['block-like', 'multiline-expression', 'return', 'export'] },
        { blankLine: 'any', prev: ['const', 'let'], next: ['const', 'let'] },
        { blankLine: 'never', prev: 'import', next: 'import' },
      ],
    },
  },
  // build.mjs also holds the callbacks that Playwright runs in the page.
  { files: ['build.mjs'], languageOptions: { globals: { ...globals.node, ...globals.browser } } },
]);
