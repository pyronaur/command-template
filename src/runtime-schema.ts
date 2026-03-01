export type RuntimeFlags = Record<string, unknown>;

export function isRuntimeFlags(value: unknown): value is RuntimeFlags {
	if (!value) {
		return false;
	}
	if (typeof value !== "object") {
		return false;
	}
	return !Array.isArray(value);
}
