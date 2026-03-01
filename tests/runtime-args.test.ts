import { expect, test } from "vitest";

import { parseRuntimeArgs } from "../src/runtime-args.ts";

test("parseRuntimeArgs supports --flag value and passthrough", () => {
	const parsed = parseRuntimeArgs(["hello", "--name", "Ada", "--json", "--", "x", "y"]);
	expect(parsed.args).toEqual(["hello"]);
	expect(parsed.flags).toEqual({ name: "Ada", json: true });
	expect(parsed.passthrough).toEqual(["x", "y"]);
});

test("parseRuntimeArgs supports --flag=value", () => {
	const parsed = parseRuntimeArgs(["version", "--json=false", "--name=Grace"]);
	expect(parsed.args).toEqual(["version"]);
	expect(parsed.flags).toEqual({ json: false, name: "Grace" });
});
