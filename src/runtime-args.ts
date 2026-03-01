import type { ParsedRuntimeArgs, RuntimeFlags } from "./contracts.ts";

function coerceFlagValue(value: string): string | boolean {
	const lowered = value.toLowerCase();
	if (lowered === "true") {
		return true;
	}
	if (lowered === "false") {
		return false;
	}
	return value;
}

function isFlagToken(token: string): boolean {
	return token.startsWith("--") && token.length > 2;
}

function parseFlagName(raw: string): string {
	const name = raw.trim();
	if (name) {
		return name;
	}
	throw new Error("Invalid flag token.");
}

function parseFlagToken(input: { token: string; next: string | undefined; flags: RuntimeFlags }): {
	consumedNext: boolean;
} {
	const equalsIndex = input.token.indexOf("=");
	if (equalsIndex !== -1) {
		const name = parseFlagName(input.token.slice(2, equalsIndex));
		const rawValue = input.token.slice(equalsIndex + 1);
		input.flags[name] = coerceFlagValue(rawValue);
		return { consumedNext: false };
	}
	const name = parseFlagName(input.token.slice(2));
	if (input.next && input.next !== "--" && !isFlagToken(input.next)) {
		input.flags[name] = coerceFlagValue(input.next);
		return { consumedNext: true };
	}
	input.flags[name] = true;
	return { consumedNext: false };
}

function consumePassthrough(input: {
	argv: string[];
	index: number;
	parsed: ParsedRuntimeArgs;
}): number {
	input.parsed.passthrough.push(...input.argv.slice(input.index + 1));
	return input.argv.length;
}

function consumeFlag(input: { argv: string[]; index: number; parsed: ParsedRuntimeArgs }): number {
	const consumed = parseFlagToken({
		token: input.argv[input.index] ?? "",
		next: input.argv[input.index + 1],
		flags: input.parsed.flags,
	});
	if (consumed.consumedNext) {
		return input.index + 1;
	}
	return input.index;
}

function consumeToken(input: { argv: string[]; index: number; parsed: ParsedRuntimeArgs }): number {
	const token = input.argv[input.index];
	if (!token) {
		return input.index;
	}
	if (token === "--") {
		return consumePassthrough(input);
	}
	if (!isFlagToken(token)) {
		input.parsed.args.push(token);
		return input.index;
	}
	return consumeFlag(input);
}

export function parseRuntimeArgs(argv: string[]): ParsedRuntimeArgs {
	const parsed: ParsedRuntimeArgs = { args: [], flags: {}, passthrough: [] };
	for (let index = 0; index < argv.length; index += 1) {
		index = consumeToken({ argv, index, parsed });
	}
	return parsed;
}
