---
summary: "Complete command-template API reference: CLI commands, flag parsing, exit behavior, and TypeScript module surfaces."
read_when:
  - Need exact command and flag contracts for command-template.
  - Integrating wrapper tooling around the CLI runtime parser.
  - Extending this template with additional command modules.
---

# command-template API Reference

This document defines every API surface in this repository:

- CLI commands and flags
- Runtime argument parsing and coercion behavior
- Exit codes
- TypeScript module exports and extension points

## 1) CLI API

Entry point: `command-template` (`bin/command-template.ts`).

### 1.1 Commands

- `command-template hello [--name <name>] [--json]`
- `command-template version [--json]`

### 1.2 Global/help behavior

- `command-template` prints top-level help.
- `command-template help` prints top-level help.
- `command-template help <command>` prints command usage.
- `command-template <command> --help` prints usage for that command.

### 1.3 Command outputs

`hello`:

- text mode:
  - `command=hello`
  - `name=<name>`
  - `message=Hello, <name>!`
- JSON mode (`--json`):

```json
{
  "command": "hello",
  "name": "World",
  "message": "Hello, World!"
}
```

`version`:

- text mode:
  - `command=version`
  - `version=<package-version>`
- JSON mode (`--json`):

```json
{
  "command": "version",
  "version": "0.1.0"
}
```

## 2) Runtime Args Parsing API

Runtime parser: `parseRuntimeArgs(argv)` in `src/runtime-args.ts`.

Supported forms:

- `--flag`
- `--flag value`
- `--flag=value`

Special handling:

- `"true"` and `"false"` values are coerced to booleans.
- `--` starts passthrough collection.

Parsed shape:

```ts
type ParsedRuntimeArgs = {
	args: string[];
	flags: Record<string, unknown>;
	passthrough: string[];
};
```

## 3) Flag Reader API

Helpers in `src/cli.ts`:

- `readFlagString(flags, name)` -> `string | undefined`
- `requireFlagString(flags, name)` -> `string`
- `readFlagBool(flags, name)` -> `boolean`
- `readFlagNumber(flags, name)` -> `number | undefined` (positive integers only)

Rules:

- `readFlagBool` accepts `true`, `false`, `1`, `0`.
- invalid values throw usage errors.

## 4) Exit Codes

- `0` success (`EXIT_SUCCESS`)
- `1` runtime error (`EXIT_RUNTIME_ERROR`)
- `2` usage error (`EXIT_USAGE_ERROR`)

## 5) TypeScript Module Surfaces

### 5.1 CLI entry

- `src/command-dispatch.ts`
  - `runCommandTemplateCli(argv, projectDir)`
  - `runCommandTemplateCliFromProcess()`

### 5.2 Commands

- `src/commands/hello.ts` => `runHelloCommand`
- `src/commands/version.ts` => `runVersionCommand`

### 5.3 Shared runtime

- `src/runtime-args.ts` => `parseRuntimeArgs`
- `src/cli.ts` => flag readers
- `src/errors.ts` => `TemplateError`, usage/runtime error helpers
- `src/output.ts` => `printJsonOr`

