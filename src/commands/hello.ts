/**
 * Print a hello message.
 * @autohelp
 * @usage command-template hello [--name <name>] [--json]
 * @flag --name <name> Name to greet.
 * @flag --json Print machine-readable JSON output.
 */

import { runCliCommand } from "../cli-command.ts";
import { readFlagBool, readFlagString } from "../cli.ts";
import type { CommandInput } from "../contracts.ts";
import { printJsonOr } from "../output.ts";

type HelloReport = {
	command: "hello";
	name: string;
	message: string;
};

function buildHelloReport(name: string): HelloReport {
	return {
		command: "hello",
		name,
		message: `Hello, ${name}!`,
	};
}

function printHelloHuman(report: HelloReport): void {
	console.log(`command=${report.command}`);
	console.log(`name=${report.name}`);
	console.log(`message=${report.message}`);
}

export async function runHelloCommand(input: CommandInput): Promise<void> {
	await runCliCommand(input, async (context) => {
		const name = readFlagString(context.flags, "name") ?? "World";
		const asJson = readFlagBool(context.flags, "json");
		const report = buildHelloReport(name);
		printJsonOr(report, asJson, printHelloHuman);
	});
}
