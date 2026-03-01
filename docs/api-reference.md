---
summary: "Complete command-template API reference: CLI commands, Commander+Zod contracts, exit behavior, and TypeScript module surfaces."
read_when:
  - Need exact command and flag contracts for command-template.
  - Integrating wrapper tooling around the Commander program.
  - Extending this template with additional command modules.
---

# command-template API Reference

This document defines every API surface in this repository:

- CLI commands and flags
- Commander parsing and help behavior
- Zod option-contract behavior
- Exit codes
- TypeScript module exports and extension points

## 1) CLI API

Entry point: `command-template` (`bin/command-template.ts`).

### 1.1 Commands

- `command-template hello [--name <name>]`
- `command-template project version`

### 1.2 Global/help behavior

- `command-template` prints top-level help.
- `command-template --version` prints package version.
- `command-template help` prints top-level help.
- `command-template help <command>` prints command usage.
- `command-template <command> --help` prints usage for that command.

### 1.3 Command outputs

`hello`:

- `Hello, <name>.`

`project version`:

- `Package version is <package-version>.`

## 2) Commander + Zod Command Contract API

Dispatcher builds a Commander program in `src/command-dispatch.ts` and registers command definitions.

Each command definition uses:

- `path` as `[string]` or `[string, string]`
- `description`
- `configure(command)` for Commander options
- `optionsSchema` (Zod)
- `run({ projectDir, options })`

`run` receives `options` typed from `optionsSchema` via Zod output inference.

Hierarchy examples:

- One-level: `path: ["publish"]` => `command-template publish`
- Two-level: `path: ["project", "publish"]` => `command-template project publish`

Command definitions are declared with `defineCommand(...)` and registered via `registerCommand(...)` in `src/command-definition.ts`.

Validation behavior:

- Commander parses CLI args/options.
- Parsed options are validated through command `optionsSchema`.
- Validation failures are treated as usage errors.
- Runtime command errors are treated as runtime errors.

## 3) Exit Codes

- `0` success (`EXIT_SUCCESS`)
- `1` runtime error (`EXIT_RUNTIME_ERROR`)
- `2` usage error (`EXIT_USAGE_ERROR`)

## 4) TypeScript Module Surfaces

### 4.1 CLI entry

- `src/command-dispatch.ts`
  - `runCommandTemplateCli(argv, projectDir)`
  - `runCommandTemplateCliFromProcess()`

### 4.2 Command contract layer

- `src/command-definition.ts`
  - `defineCommand`
  - `registerCommand`

### 4.3 Commands

- `src/commands/hello.ts` => `helloCommand`
- `src/commands/version.ts` => `versionCommand`

### 4.4 Shared runtime

- `src/errors.ts` => `TemplateError`, usage/runtime error helpers
- `src/contracts.ts` => shared command definition/run context types
