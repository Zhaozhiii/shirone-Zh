import { readdir, rm } from "node:fs/promises";
import { join } from "node:path";

// Album metadata is a build input. It may include a gallery password.
const albums = "dist/images/albums";
const entries = await readdir(albums, { withFileTypes: true }).catch(
	(error) => {
		if (error.code !== "ENOENT") throw error;
		return [];
	},
);
for (const entry of entries) {
	if (entry.isDirectory()) {
		await rm(join(albums, entry.name, "info.json"), { force: true });
	}
}
