import { spawnSync } from "node:child_process";

// The build reads the private content checkout. Keep its output out of Actions logs.
const commands = {
	materialize: [process.execPath, ["scripts/content/sync.mjs"]],
	check: [process.execPath, ["node_modules/astro/bin/astro.mjs", "check"]],
	build: ["pnpm", ["build"]],
};
const phase = process.argv[2];
if (!Object.hasOwn(commands, phase))
	throw new Error("Unknown private build phase");
const [command, args] = commands[phase];
const { status } = spawnSync(command, args, {
	stdio: "ignore",
	shell: process.platform === "win32" && command === "pnpm",
});
if (status !== 0) {
	console.error(
		`Private ${phase} failed. Run the same phase locally to see the diagnostics.`,
	);
	process.exit(1);
}
console.log(`Private ${phase} passed.`);
