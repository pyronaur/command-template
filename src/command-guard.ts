import { toTemplateError } from "./errors.ts";

export async function runWithErrorHandling(action: () => Promise<void>): Promise<void> {
	try {
		await action();
	} catch (error) {
		throw toTemplateError(error);
	}
}
