// ESLint flat config for the Node server and the Firefox extension.
//
// The dependencies are installed in `Node/`, not at the repository root, so this config cannot import
// `@eslint/js` with a bare specifier: Node resolves a config's imports from the config file's own
// directory, and ESLint 10 stopped tolerating that. `createRequire` anchored at Node/package.json asks
// for the packages where npm actually put them, which keeps `js.configs.recommended` instead of an
// inlined copy of the rules and moves neither dependency.
import { createRequire } from 'node:module';

const require = createRequire(new URL('./Node/package.json', import.meta.url));
const js = require('@eslint/js');
const globals = require('globals');

export default [
  {
    ignores: [
      'Node/node_modules/**',
      'coverage/**',
      'web-ext-artifacts/**',
    ],
  },
  js.configs.recommended,
  {
    files: ['Node/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.node,
    },
    rules: {
      'no-console': 'off',
    },
  },
  {
    files: ['Firefox/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'script',
      globals: {
        ...globals.browser,
        browser: 'readonly',
      },
    },
    rules: {
      'no-console': 'off',
    },
  },
];
