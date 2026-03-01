export function parseJsonObject(raw: string): object {
	const parsed = JSON.parse(raw);
	if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
		return parsed;
	}
	throw new Error("Expected JSON object output.");
}

export function readStringField(input: object, field: string): string {
	const value = Reflect.get(input, field);
	if (typeof value === "string") {
		return value;
	}
	throw new Error(`Expected string field: ${field}`);
}
