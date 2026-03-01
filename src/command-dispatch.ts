import { runHelloCommand } from "./commands/hello.ts";
import { runVersionCommand } from "./commands/version.ts";
import type { CommandInput } from "./contracts.ts";
import { usageError } from "./errors.ts";
import { parseRuntimeArgs } from "./runtime-args.ts";

type CommandName = "hello" | "version";
type CommandHandler = (input: CommandInput) => Promise<void>;

const COMMAND_HANDLERS: Record<CommandName, CommandHandler> = {
	hello: runHelloCommand,
	version: runVersionCommand,
};

const COMMAND_USAGES: Record<CommandName, string> = {
	hello: "command-template hello [--name <name>] [--json]",
	version: "command-template version [--json]",
};

const TOP_LEVEL_HELP = [
	"Command Template (command-template)",
	"",
	"Usage:",
	"  command-template <command> [options]",
	"",
	"Commands:",
	"  hello    Print a hello message.",
	"  version  Print package version.",
	"",
	"Use:",
	"  command-template <command> --help",
].join("\n");

function isCommandName(value: string): value is CommandName {
	return value in COMMAND_HANDLERS;
}

function printTopLevelHelp(): void {
	console.log(TOP_LEVEL_HELP);
}

function printCommandHelp(command: CommandName): void {
	console.log(COMMAND_USAGES[command]);
}

function maybePrintHelp(input: {
	command: string | undefined;
	commandArgs: string[];
	flags: Record<string, unknown>;
}): boolean {
	if (!input.command || input.command === "help") {
		const nestedCommand = input.commandArgs[0];
		if (nestedCommand && isCommandName(nestedCommand)) {
			printCommandHelp(nestedCommand);
			return true;
		}
		printTopLevelHelp();
		return true;
	}
	if (input.flags.help === true && isCommandName(input.command)) {
		printCommandHelp(input.command);
		return true;
	}
	return false;
}

export async function runCommandTemplateCli(argv: string[], projectDir: string): Promise<void> {
	const parsed = parseRuntimeArgs(argv);
	const [command, ...commandArgs] = parsed.args;
	if (
		maybePrintHelp({
			command,
			commandArgs,
			flags: parsed.flags,
		})
	) {
		return;
	}
	if (!command || !isCommandName(command)) {
		throw usageError(`Unknown command: ${command}`);
	}
	await COMMAND_HANDLERS[command]({
		args: commandArgs,
		flags: parsed.flags,
		projectDir,
		passthrough: parsed.passthrough,
	});
}

export async function runCommandTemplateCliFromProcess(): Promise<void> {
	await runCommandTemplateCli(process.argv.slice(2), process.cwd());
}
