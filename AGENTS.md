# Repository Guidelines

## Project Structure & Module Organization

This is the Next.js/React TypeScript app for `app.zetkin.org`. Route code lives in both `src/app/` and `src/pages/`, so check both routers before adding or moving pages. Feature-owned UI, hooks, stores, RPC helpers, and localization message IDs live under `src/features/`. Shared design-system code is in `src/zui/`, global app utilities are in `src/core/` and `src/utils/`, translations are generated into `src/locale/`, and static assets live in `public/`. Playwright integration tests are under `integrationTesting/tests/`; unit and component specs are colocated as `*.spec.ts` or `*.spec.tsx`.

## Build, Test, and Development Commands

Use Node.js `>=22` and install dependencies with `npm install`.

- `npm run devserver` starts the local Next.js dev server on `http://localhost:3000`.
- `npm run build` creates a production Next.js build.
- `npm run check-types` runs TypeScript without emitting files.
- `npm run lint` runs ESLint, Prettier checks, and translation linting.
- `npm test` runs Jest unit/component tests.
- `npm run e2e:ci` runs the Playwright integration suite in CI mode.
- `npm run suite` runs checks, Jest, and Playwright in sequence.
- `npm run storybook` starts Storybook on port `6006`.

## Coding Style & Naming Conventions

Prettier is authoritative: single quotes and ES5 trailing commas. ESLint extends Next.js, TypeScript, accessibility, Storybook, and Prettier rules. Prefer `const`, keep imports separated by configured groups, use `on` prefixes for React handler names, avoid `console`, `dangerouslySetInnerHTML`, `switch`, and focused tests. Keep feature text in the relevant `l10n/messageIds.ts` file; do not hard-code UI strings. Update locale YAML only through the project workflow, normally `npm run make-yaml`.

## Testing Guidelines

Jest uses React Testing Library for unit and component tests; import testing helpers from the project test utilities when available. React Intl tests render message IDs, so assert IDs rather than translated copy. Playwright tests live in `integrationTesting/tests/`; use `npm run e2e:skipbuild` when iterating on tests against an existing build. See `TESTING.md` and `docs/testing/` for deeper patterns.

## Commit & Pull Request Guidelines

Commit messages use short imperative sentences, for example `Fix useFilteredCampaignEvents parameters to match actual use`. Branch from `main` using `issue-N/short-description`, or `undocumented/short-description` when no issue exists. Pull requests should fill out the repository template: description, screenshots when UI changes, change list, AI usage, reviewer instructions, related issues, and confirmation that formatting, linting, and type checks pass locally.
