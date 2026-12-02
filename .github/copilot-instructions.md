# Copilot Instructions for useweb

## Core Commands

- `npm run dev`: Storybook dev server on port 7001 (requires Node v20.18.2+)
- `npm run tests:ts-types`: TypeScript check
- `npm run tests:lint`: lint with oxlint and format with oxfmt
- `npm run format:check`: check formatting
- `npm run lerna:build`: build every package
- `npm run functions:dev`: Firebase functions emulator

## Architecture

- Lerna monorepo with independently versioned packages under `packages/`, published as `@useweb/*`
- Packages are grouped by area: `data`, `dataDisplay`, `feedback`, `input`, `navigation`, `serverless`, `utils`, etc.
- Each package builds with `@useweb/compiler`
- Storybook config lives in `devtools/storybook`

## Style Rules

- Use TypeScript everywhere
- Use `type` imports for types
- Prefer named exports for types, default exports for functions and components
- Use `@useweb/assert` for runtime prop validation
- Always use objects as function arguments named `props`
- Use map/forEach, not for-loops
- Only one variable in if statements
- Return values in variable declarations, not directly in the return statement
- Place function files in folders named after the function
- Props type: `${FunctionName}Props` (PascalCase), always exported
- Use `{}[]` for array types
- React components: style with the inline `sx` prop and CSS grid, and add a `data-id` prop (the component name) to the root element

## References

- See `.github/instructions/javascript.instructions.md` for detailed JS/TS and React rules
- Use placehold.co for placeholder images in stubs
