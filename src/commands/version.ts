/**
 * Print package version.
 * @autohelp
 * @usage command-template version [--json]
 * @flag --json Print machine-readable JSON output.
 */

import * as fs from "node:fs/promises";

import { runCliCommand } from "../cli-command.ts";
import { readFlagBool } from "../cli.ts";
import type { CommandInput } from "../contracts.ts";
import { runtimeError } from "../errors.ts";
import { printJsonOr } from "../output.ts";

const PACKAGE_JSON_PATH = new URL("../../package.json", import.meta.url);

type VersionReport = {
	command: "version";
	version: string;
};

async function readPackageVersion(): Promise<string> {
	const raw = await fs.readFile(PACKAGE_JSON_PATH, "utf8");
	const parsed = JSON.parse(raw);
	if (typeof parsed === "object" && parsed && !Array.isArray(parsed)) {
		const version = Reflect.get(parsed, "version");
		if (typeof version === "string" && version.trim()) {
			return version.trim();
		}
	}
	throw runtimeError("Package version is missing.");
}

function printVersionHuman(report: VersionReport): void {
	console.log(`command=${report.command}`);
	console.log(`version=${report.version}`);
}

export async function runVersionCommand(input: CommandInput): Promise<void> {
	await runCliCommand(input, async (context) => {
		const version = await readPackageVersion();
		const asJson = readFlagBool(context.flags, "json");
		const report: VersionReport = { command: "version", version };
		printJsonOr(report, asJson, printVersionHuman);
	});
}
