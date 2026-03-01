import { usageError } from "./errors.ts";
import type { RuntimeFlags } from "./runtime-schema.ts";
import { isRuntimeFlags } from "./runtime-schema.ts";

const INTEGER_FLAG_PATTERN = /^\d+$/;

function parseBooleanFlag(name: string, value: string): boolean {
	if (value === "true") {
		return true;
	}
	if (value === "false") {
		return false;
	}
	if (value === "1") {
		return true;
	}
	if (value === "0") {
		return false;
	}
	throw usageError(`Invalid --${name} value: ${value}`);
}

function parsePositiveIntegerFlag(name: string, value: string): number {
	if (!INTEGER_FLAG_PATTERN.test(value)) {
		throw usageError(`Invalid --${name} value: ${value}`);
	}
	const parsed = Number(value);
	if (Number.isSafeInteger(parsed) && parsed > 0) {
		return parsed;
	}
	throw usageError(`Invalid --${name} value: ${value}`);
}

function validatePositiveIntegerFlag(name: string, value: number): number {
	if (Number.isSafeInteger(value) && value > 0) {
		return value;
	}
	throw usageError(`Invalid --${name} value: ${value}`);
}

function parseRuntimeFlags(raw: RuntimeFlags): RuntimeFlags {
	if (isRuntimeFlags(raw)) {
		return raw;
	}
	throw usageError("Invalid runtime flags payload.");
}

function formatFlagValue(value: RuntimeFlags[string]): string {
	const asJson = JSON.stringify(value);
	if (typeof asJson === "string") {
		return asJson;
	}
	return Object.prototype.toString.call(value);
}

export function readFlagString(flags: RuntimeFlags, name: string): string | undefined {
	const value = parseRuntimeFlags(flags)[name];
	if (value === undefined) {
		return undefined;
	}
	if (typeof value === "string") {
		const trimmed = value.trim();
		if (trimmed) {
			return trimmed;
		}
		throw usageError(`Invalid --${name} value: ${JSON.stringify(value)}`);
	}
	throw usageError(`Invalid --${name} value: ${formatFlagValue(value)}`);
}

export function requireFlagString(flags: RuntimeFlags, name: string): string {
	const value = readFlagString(flags, name);
	if (value) {
		return value;
	}
	throw usageError(`--${name} is required.`);
}

export function readFlagBool(flags: RuntimeFlags, name: string): boolean {
	const value = parseRuntimeFlags(flags)[name];
	if (value === undefined) {
		return false;
	}
	if (typeof value === "boolean") {
		return value;
	}
	if (typeof value === "string") {
		return parseBooleanFlag(name, value.trim().toLowerCase());
	}
	throw usageError(`Invalid --${name} value: ${formatFlagValue(value)}`);
}

export function readFlagNumber(flags: RuntimeFlags, name: string): number | undefined {
	const value = parseRuntimeFlags(flags)[name];
	if (value === undefined) {
		return undefined;
	}
	if (typeof value === "number") {
		return validatePositiveIntegerFlag(name, value);
	}
	if (typeof value === "string") {
		return parsePositiveIntegerFlag(name, value.trim());
	}
	throw usageError(`Invalid --${name} value: ${formatFlagValue(value)}`);
}
