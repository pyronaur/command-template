# command-template

Reusable strict TypeScript CLI template for npm packages.

It mirrors the `agent-loop` command architecture and quality gates while keeping the starter surface lean.

## Features

- Node 25 + npm + ESM TypeScript setup.
- Strict lint/typecheck/duplication/unused checks.
- CLI routing with explicit help and usage errors.
- Reusable command pattern with flag helpers.
- Starter commands: `hello` and `version`.

## Prerequisites

- Node.js 25 or newer
- npm

Install dependencies:

```bash
npm install
```

## Commands

```bash
command-template hello [--name <name>] [--json]
command-template version [--json]
```

Examples:

```bash
command-template hello
command-template hello --name Ada
command-template hello --name Ada --json
command-template version
command-template version --json
```

## Development Commands

```bash
npm test
make lint-dry
make lint
```

## Add a New Command

1. Add `src/commands/<name>.ts`.
2. Export the handler and wire it in `src/command-dispatch.ts`.
3. Add command tests under `tests/`.
4. Update command usage in this README and `docs/api-reference.md`.

## Use This as a Template Repo

When cloning or generating a new package from this template, update:

1. `package.json`:
   - `name`
   - `description`
   - `bin` command key and path
2. `bin/command-template.ts` filename (if command name changes).
3. `src/command-dispatch.ts`:
   - top-level CLI title
   - usage strings
4. README examples and docs command names.
5. tests that assert command names/output.

## API Docs

- `docs/api-reference.md`

