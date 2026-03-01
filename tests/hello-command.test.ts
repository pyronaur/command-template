import { expect, test } from "vitest";

import { runHelloCommand } from "../src/commands/hello.ts";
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

test("hello command prints default greeting in text mode", async () => {
	const lines = await captureConsoleLogs(async () => {
		await runHelloCommand(baseInput({}));
	});
	expect(lines).toEqual(["command=hello", "name=World", "message=Hello, World!"]);
});

test("hello command prints custom greeting in json mode", async () => {
	const lines = await captureConsoleLogs(async () => {
		await runHelloCommand(baseInput({ name: "Ada", json: true }));
	});
	const raw = lines[0];
	if (!raw) {
		throw new Error("Missing JSON output.");
	}
	const payload = parseJsonObject(raw);
	expect(readStringField(payload, "command")).toBe("hello");
	expect(readStringField(payload, "name")).toBe("Ada");
	expect(readStringField(payload, "message")).toBe("Hello, Ada!");
});
