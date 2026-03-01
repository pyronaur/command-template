import type { RuntimeFlags } from "./runtime-schema.ts";

export type { RuntimeFlags } from "./runtime-schema.ts";

export type ParsedRuntimeArgs = {
	args: string[];
	flags: RuntimeFlags;
	passthrough: string[];
};

export type CommandInput = {
	args: string[];
	flags: RuntimeFlags;
	projectDir: string;
	passthrough: string[];
};
