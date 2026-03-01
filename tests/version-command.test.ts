import { expect, test } from "vitest";

import { runVersionCommand } from "../src/commands/version.ts";
import { captureConsoleLogs } from "./helpers/console.ts";
import { parseJsonObject, readStringField } from "./helpers/json.ts";

function baseInput(flags: Record<string, unknown>) {
	return {
		args: [],
		flags,
		projectDir: process.cwd(),
		passthrough: [],
	};
}

test("version command prints text output", async () => {
	const lines = await captureConsoleLogs(async () => {
		await runVersionCommand(baseInput({}));
	});
	expect(lines[0]).toBe("command=version");
	expect(lines[1]).toMatch(/^version=\d+\.\d+\.\d+/);
});

test("version command prints json output", async () => {
	const lines = await captureConsoleLogs(async () => {
		await runVersionCommand(baseInput({ json: true }));
	});
	const raw = lines[0];
	if (!raw) {
		throw new Error("Missing JSON output.");
	}
	const payload = parseJsonObject(raw);
	expect(readStringField(payload, "command")).toBe("version");
	expect(readStringField(payload, "version")).toMatch(/^\d+\.\d+\.\d+/);
});
