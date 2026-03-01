import { expect, test } from "vitest";

import { runCommandTemplateCli } from "../src/command-dispatch.ts";
import { TemplateError } from "../src/errors.ts";
import { captureConsoleLogs } from "./helpers/console.ts";

test("dispatch prints top-level help when no args", async () => {
	const lines = await captureConsoleLogs(async () => {
		await runCommandTemplateCli([], process.cwd());
	});
	expect(lines[0]).toContain("Command Template");
	expect(lines[0]).toContain("Usage:");
});

test("dispatch prints command help from help subcommand", async () => {
	const lines = await captureConsoleLogs(async () => {
		await runCommandTemplateCli(["help", "hello"], process.cwd());
	});
	expect(lines).toEqual(["command-template hello [--name <name>] [--json]"]);
});

test("dispatch prints command help from --help flag", async () => {
	const lines = await captureConsoleLogs(async () => {
		await runCommandTemplateCli(["version", "--help"], process.cwd());
	});
	expect(lines).toEqual(["command-template version [--json]"]);
});

test("dispatch throws usage error for unknown command", async () => {
	try {
		await runCommandTemplateCli(["wat"], process.cwd());
		throw new Error("Expected usage error.");
	} catch (error) {
		if (!(error instanceof TemplateError)) {
			throw error;
		}
		expect(error.exitCode).toBe(2);
		expect(error.message).toContain("Unknown command: wat");
	}
});
