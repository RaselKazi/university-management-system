# CLAUDE.md

app is an open-source CRM built as an Nx / Yarn 4 monorepo. Its architecture spans frontend, backend, shared libraries, UI components, SDK, CLI, and end-to-end testing packages.

## Repository Architecture

| Package           | Responsibility                      | Primary Technologies                        |
| ----------------- | ----------------------------------- | ------------------------------------------- |
| `app-front`       | CRM frontend                        | React 18, Jotai, Linaria, Vite              |
| `app-server`      | Backend and API                     | NestJS, TypeORM, PostgreSQL, Redis, GraphQL |
| `app-shared`      | Shared utilities and types          | TypeScript                                  |
| `app-ui`          | Reusable UI component library       | React, TypeScript                           |
| `app-sdk`         | Application definitions and runtime | TypeScript                                  |
| `app-cli`         | Standalone developer CLI            | TypeScript, Node.js                         |
| `app-e2e-testing` | End-to-end testing                  | Playwright                                  |

Understand the package boundaries and dependency relationships before modifying code.

## Core Engineering Principles

- Follow the surrounding implementation. Adjacent files take precedence over generic conventions, especially for file naming and architecture.
- Treat existing code as the source of truth for APIs, data structures, component contracts, and business rules.
- Prefer minimal, focused changes over unnecessary refactoring.
- Preserve existing architectural patterns unless the task explicitly requires changing them.
- Avoid introducing unnecessary dependencies, abstractions, or duplicate utilities.
- Never assume an implementation detail. Inspect its actual usage and dependencies first.
- Keep changes backward-compatible unless explicitly requested otherwise.

## Coding Standards

### TypeScript

- Prefer `type` over `interface`, except when extending third-party interfaces.
- Use descriptive names for types, variables, functions, and generics.
- Never use `any`; prefer `unknown` with proper type narrowing.
- Prefer string literal unions over enums, except GraphQL enums.
- Use named exports only.
- Avoid unnecessary type assertions and non-null assertions.
- Define explicit return types where they improve clarity.
- Keep functions focused and responsibilities clearly separated.
- Use immutable patterns where practical.

### Naming Conventions

- Use descriptive names without unnecessary abbreviations.
- Use `SCREAMING_SNAKE_CASE` for constants.
- Suffix component prop types with `Props`.
- Follow the naming conventions of the surrounding package.
- Avoid introducing inconsistent naming conventions into existing modules.

### React

- Use functional components exclusively.
- Prefer event handlers over `useEffect` for state updates.
- Avoid unnecessary effects, derived state, and redundant component state.
- Follow existing Jotai state-management patterns.
- Keep components focused and reusable.
- Avoid unnecessary client-side computations and rendering.
- Preserve existing component composition patterns.

### Comments

- Use short `//` comments, never JSDoc blocks.
- Explain why, not what.
- Comment only non-obvious constraints, workarounds, invariants, and deliberate deviations.
- Keep comments to one or two lines whenever possible.
- Never add comments that simply narrate the implementation.
- Do not reproduce existing long comments when modifying nearby code.

## Repository Utilities

Before implementing new functionality, search for existing utilities and abstractions.

Prefer existing helpers whenever applicable:

**`app-shared/utils`**

- `isDefined`
- `isNonEmptyArray`
- `isPlainObject`

**`@sniptt/guards`**

- `isNonEmptyString`
- `isString`
- `isNull`
- `isObject`

Avoid duplicating existing functionality.

## Frontend Development

Before modifying `app-front` or `app-ui`:

1. Read the root `DESIGN.md`.
2. Inspect the existing component implementation.
3. Check component APIs and established styling patterns.
4. Inspect nearby screens for consistent composition.
5. Use existing shared components whenever possible.

### UI Standards

- Use Linaria for `app-front` styling.
- Follow the existing zero-runtime styling architecture.
- Do not introduce alternative styling systems without justification.
- Use Lingui for user-facing text.
- Use `doNotTranslate()` from `app-shared/i18n` for text that must remain unchanged.
- Prefer existing reusable components over custom implementations.
- Preserve accessibility, keyboard interactions, and responsive behavior.

### Icons

- Consult `packages/app-ui/src/icon/icon-dictionary.md` for canonical product icons.
- Import icons from `app-ui/icon`.
- Never import icons directly from `@tabler/icons-react`.
- Use appropriate action and status icons for their respective concepts.

## Backend Development

Before modifying `app-server`:

1. Inspect the existing NestJS module architecture.
2. Understand the controller, service, resolver, and repository relationships.
3. Inspect the relevant TypeORM entities and relationships.
4. Check existing guards, decorators, interceptors, and validation patterns.
5. Understand transaction boundaries and database side effects.

### Backend Standards

- Follow existing NestJS dependency injection patterns.
- Keep business logic inside the appropriate services.
- Follow established repository and persistence abstractions.
- Preserve existing authorization and permission checks.
- Reuse existing validation and error-handling mechanisms.
- Avoid bypassing established service boundaries.
- Handle asynchronous operations and failures explicitly.
- Consider transaction consistency when modifying multiple related records.

### Database Changes

- Inspect entity relationships before modifying persistence logic.
- Follow existing TypeORM conventions.
- Never modify production data directly.
- Use the repository's migration and upgrade-command workflows.
- Preserve existing data compatibility.
- Consider indexing, query performance, and migration safety.

For entity file changes, generate the required instance command:

`npx nx run app-server:database:migrate:generate --name <name> --type <fast|slow>`

Follow `packages/app-server/docs/UPGRADE_COMMANDS.md`.

## Shared Packages and SDK

- Keep shared code independent of frontend- or backend-specific implementations.
- Avoid introducing browser-only dependencies into isomorphic packages.
- Preserve public APIs and package boundaries.
- Inspect downstream consumers before changing exported types or functions.
- Follow existing SDK application-definition and runtime conventions.
- Ensure shared package changes do not introduce circular dependencies.

## Testing Standards

Test behavior rather than implementation details.

### Unit Tests

- Use Jest for packages configured with Jest.
- Use Vitest for `app-ui`.
- Prefer user-visible text and accessible roles in component tests.
- Use `@testing-library/user-event` for user interactions.
- Cover success, failure, boundary, and regression scenarios.

### Integration Tests

- Verify interactions between relevant services and persistence layers.
- Test authorization and validation behavior.
- Verify transaction and database consistency where applicable.

### E2E Tests

- Use Playwright.
- Follow existing fixtures and authentication workflows.
- Prefer stable selectors and accessible interactions.
- Avoid brittle timing-based assertions.

## Required Development Commands

### Development

```bash
bash packages/app-utils/setup-dev-env.sh
yarn start
```

The setup script is required only when the task needs a running application and local infrastructure.

### Testing

```bash
npx jest path/to/file.spec.ts --config=packages/<pkg>/jest.config.mjs

npx vitest run --root packages/app-ui --project unit <file>

npx nx test app-server

npx nx run app-server:test:integration:with-db-reset
```

### Linting and Formatting

```bash
npx nx lint:diff-with-main app-server

npx nx fmt <pkg>
```

For automatic lint fixes:

```bash
npx nx lint:diff-with-main app-server --configuration=fix
```

### Type Checking

```bash
npx tsgo -p tsconfig.json --noEmit
```

Run this from the relevant package directory when verifying changes.

### Building

```bash
npx nx build app-shared
```

Build `app-shared` before testing dependent packages when its source has changed or its branch-specific distribution may be stale.

### Storybook

```bash
npx nx storybook:build app-front

npx nx storybook:test app-front
```

### Database

```bash
npx nx database:reset app-server
```

### GraphQL

After GraphQL schema changes:

```bash
npx nx run app-front:graphql:generate
```

For metadata schema changes:

```bash
npx nx run app-front:graphql:generate --configuration=metadata
```

## Important Repository Gotchas

### Nx Caching

Nx may return stale cached results.

For reliable type checking, use:

```bash
npx tsgo -p tsconfig.json --noEmit
```

### Shared Package Distribution

`app-shared/dist` is branch-specific state and is not tracked.

After switching branches or modifying `app-shared`, run:

```bash
npx nx build app-shared --skip-nx-cache
```

### Translation Catalogs

Do not commit generated translation catalogs unless translations are explicitly part of the task.

Avoid committing unrelated changes under:

- `packages/app-server/src/engine/core-modules/i18n/locales/*.po`
- `locales/generated/*`

### Upgrade Commands

- Only add or modify files under the current `app_CURRENT_VERSION` directory.
- Use a real epoch-millisecond timestamp.
- The timestamp must be strictly greater than every existing timestamp in that directory.
- Instance commands implement `up` and `down`.
- Workspace commands implement only `runOnWorkspace`.
- Never rewrite previously committed migration logic.
- Keep migration-specific helpers and constants inside the version directory.
- Never make runtime code depend on migration state.

### Git Commit Rules

- Never include AI attribution in commit messages.
- Do not add `@anthropic.com` co-author trailers.
- Do not add `Generated with Claude Code` lines.
- Keep commits focused and descriptive.
- Never commit unrelated generated files or local configuration changes.

## AI-Assisted Development Workflow

Follow this workflow for every engineering task.

### 1. Understand

- Read the task carefully.
- Identify the affected package and module.
- Inspect relevant files and their dependencies.
- Understand existing behavior before proposing changes.

### 2. Plan

- Identify the root cause or implementation requirement.
- Determine the smallest appropriate solution.
- Identify affected types, APIs, components, and tests.
- Consider backward compatibility and potential regressions.

### 3. Implement

- Follow existing architecture and conventions.
- Make focused changes.
- Reuse existing utilities and abstractions.
- Avoid unrelated refactoring.
- Keep code readable and maintainable.

### 4. Verify

- Run relevant tests.
- Run linting and formatting.
- Run package-level type checking.
- Inspect generated files and Git diffs.
- Resolve issues introduced by the changes.

### 5. Review

Before completing a task, verify:

- No unnecessary files were modified.
- No duplicate utilities or abstractions were introduced.
- No `any` types were added.
- No accidental API or behavior changes occurred.
- No generated artifacts or translation catalogs were unintentionally included.
- No unrelated changes exist in the final diff.

### 6. Report

Provide a concise summary containing:

- What changed.
- Why it changed.
- Which files were affected.
- Tests and verification performed.
- Any remaining limitations or known issues.

## Final Engineering Principle

Understand the architecture before changing it. Prefer existing patterns over personal conventions. Make the smallest correct change, verify its behavior, and preserve the long-term maintainability of the app monorepo.
