import { runWithErrorHandling } from "./command-guard.ts";
import type { CommandInput } from "./contracts.ts";

export async function runCliCommand(
	input: CommandInput,
	handler: (input: CommandInput) => Promise<void>,
): Promise<void> {
	await runWithErrorHandling(async () => {
		await handler(input);
	});
}
