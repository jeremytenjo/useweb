<p align="center">
  <img width="1200" src="devtools/storybook/public/images/banner-sb.svg" alt="useweb">
</p>

# useweb

A monorepo of React components, hooks and TypeScript utilities that I've built and reused across my own products since 2021. Each package is published separately to npm under `@useweb/*`.

**[Browse the Storybook →](https://useweb-lib.web.app)**

## What's inside

| Area | Packages (examples) |
| --- | --- |
| UI | `@useweb/ui`, `@useweb/ui-theme`, `@useweb/icon`, `@useweb/particles`, `@useweb/style-system` |
| Data fetching and state | `@useweb/use-async`, `@useweb/use-async-ui`, `@useweb/use-data-ui`, `@useweb/use-infinite-list`, `@useweb/use-local-db`, `@useweb/use-local-storage`, `@useweb/use-next-api` |
| Testing tools | `@useweb/fetch-tester`, `@useweb/async-tester`, `@useweb/next-api-tester`, `@useweb/firebase-function-tester` |
| Browser and UX | `@useweb/use-install-prompt`, `@useweb/use-key-press`, `@useweb/use-pull-to-refresh`, `@useweb/on-swipe`, `@useweb/share`, `@useweb/scroll-into-view` |
| Utilities | `@useweb/assert`, `@useweb/date`, `@useweb/format-to-units`, `@useweb/flatten-object`, `@useweb/qr-code-generator`, `@useweb/throw-error` |
| Tooling | `@useweb/compiler` (the shared build used by every package), `@useweb/task` |

Packages live under [`packages/`](packages), grouped by area (`data`, `dataDisplay`, `feedback`, `input`, `navigation`, `serverless`, `utils` and so on).

## Install a package

```bash
npm install @useweb/ui
```

## Develop locally

Requires Node 20.18.2 or later.

```bash
npm install
npm run dev          # Storybook on http://localhost:7001
npm run tests:ts-types
npm run tests:lint
```

## Stack

React, TypeScript, MUI, Emotion, Storybook, Lerna (independent versioning), Firebase and Supabase helpers, oxlint and oxfmt.

## License

[ISC](LICENSE) © Jeremy Tenjo
