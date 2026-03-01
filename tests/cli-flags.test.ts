import { expect, test } from "vitest";

import { readFlagBool, readFlagNumber, readFlagString, requireFlagString } from "../src/cli.ts";

test("readFlagBool keeps explicit false disabled", () => {
	const output = readFlagBool({ json: "false" }, "json");
	expect(output).toBe(false);
});

test("readFlagBool reads boolean true", () => {
	const output = readFlagBool({ json: true }, "json");
	expect(output).toBe(true);
});

test("readFlagNumber rejects malformed integer values", () => {
	expect(() => readFlagNumber({ count: "1x" }, "count")).toThrow();
});

test("readFlagNumber accepts numeric flag values", () => {
	expect(readFlagNumber({ count: 5 }, "count")).toBe(5);
});

test("readFlagString trims string values", () => {
	expect(readFlagString({ name: " Ada " }, "name")).toBe("Ada");
});

test("requireFlagString throws when flag missing", () => {
	expect(() => requireFlagString({}, "name")).toThrow();
});
