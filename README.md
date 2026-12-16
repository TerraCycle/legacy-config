# @terracycle/lint-config

Shared lint and formatting rules for TerraCycle projects.

| Tool      | Entry point                                                  |
| --------- | ------------------------------------------------------------ |
| ESLint 9  | `@terracycle/lint-config/eslint`                             |
| Stylelint | `@terracycle/lint-config/stylelint`                          |
| Prettier  | `@terracycle/lint-config/prettier`                           |
| RuboCop   | `.rubocop.yml` (master), `.rubocop.yml` on the `loop` branch |

Formatting is owned by Prettier. ESLint and Stylelint report Prettier differences as
`prettier/prettier` errors, so a single `--fix` run formats and fixes.

## Install

```sh
yarn add -D @terracycle/lint-config@git+ssh://git@github.com/TerraCycleUS/legacy-config.git#master eslint@^9 prettier@^3
```

Add `stylelint@^17` too if the project has SCSS/CSS.

## ESLint

`eslint.config.js`:

```js
import terracycle from '@terracycle/lint-config/eslint'

export default [
  { ignores: ['dist'] },
  ...terracycle,
  {
    rules: {
      // project specific overrides
    },
  },
]
```

## Stylelint

`.stylelintrc.json`:

```json
{ "extends": "@terracycle/lint-config/stylelint" }
```

## Prettier

`package.json`:

```json
{ "prettier": "@terracycle/lint-config/prettier" }
```

## Legacy code

Adopt the rules in an existing codebase with a suppressions baseline instead of
mass-fixing:

```sh
yarn eslint . --suppress-all
yarn stylelint "**/*.scss" --suppress
```

Commit `eslint-suppressions.json` / `stylelint-suppressions.json`. CI then fails only on
new violations. Run with `--prune-suppressions` (ESLint) after cleaning up files.

## RuboCop

Ruby projects inherit via URL, these paths are used by many repos and must not move:

```yaml
inherit_from:
  - https://raw.githubusercontent.com/TerraCycleUS/legacy-config/master/.rubocop.yml
  # Loop projects:
  - https://raw.githubusercontent.com/TerraCycleUS/legacy-config/loop/.rubocop.yml
```
