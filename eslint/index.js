import js from '@eslint/js'
import importPlugin from 'eslint-plugin-import'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import prettierRecommended from 'eslint-plugin-prettier/recommended'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import { reactRefresh } from 'eslint-plugin-react-refresh'
import globals from 'globals'

const files = ['**/*.{js,jsx,mjs,cjs}']

export default [
  { ...js.configs.recommended, files },
  { ...importPlugin.flatConfigs.recommended, files },
  { ...react.configs.flat.recommended, files },
  { ...jsxA11y.flatConfigs.recommended, files },
  {
    files,
    languageOptions: {
      ecmaVersion: 'latest',
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
      sourceType: 'module',
    },
    name: 'terracycle/base',
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh.plugin,
    },
    rules: {
      eqeqeq: ['error', 'always'],
      'import/no-duplicates': 'error',
      'import/no-unresolved': 'off',
      'no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          ignoreRestSiblings: true,
          varsIgnorePattern: '^_',
        },
      ],
      'no-useless-concat': 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      'prefer-rest-params': 'error',
      'prefer-template': 'error',
      radix: 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'react-hooks/rules-of-hooks': 'error',
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
      'react/jsx-no-bind': [
        'error',
        {
          allowArrowFunctions: true,
          allowBind: false,
          ignoreRefs: true,
        },
      ],
      'react/jsx-no-duplicate-props': ['error', { ignoreCase: true }],
      'react/jsx-sort-props': [
        'error',
        {
          ignoreCase: true,
          shorthandFirst: false,
          shorthandLast: false,
        },
      ],
      'react/no-array-index-key': 'error',
      'react/no-deprecated': 'error',
      'react/no-did-update-set-state': 'error',
      'react/no-redundant-should-component-update': 'error',
      'react/no-typos': 'error',
      'react/no-will-update-set-state': 'error',
      'react/prop-types': 'error',
      'react/react-in-jsx-scope': 'off',
      'react/sort-default-props': 'error',
      'react/sort-prop-types': [
        'error',
        {
          callbacksLast: false,
          ignoreCase: true,
          requiredFirst: false,
        },
      ],
      'require-await': 'error',
      'sort-keys': ['error', 'asc', { caseSensitive: false }],
      yoda: 'error',
    },
    settings: {
      react: { version: 'detect' },
    },
  },
  { ...prettierRecommended, files },
]
