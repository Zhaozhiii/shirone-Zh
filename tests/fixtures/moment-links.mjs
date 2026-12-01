import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { stringify } from "yaml";

const root = resolve(process.argv[2]);
const fixture = fileURLToPath(new URL("./content", import.meta.url));
cpSync(fixture, root, { recursive: true });
function write(path, text) {
	const target = join(root, path);
	mkdirSync(dirname(target), { recursive: true });
	writeFileSync(target, text);
}
function markdown(path, data, body) {
	write(path, `---\n${stringify(data).trimEnd()}\n---\n${body}\n`);
}
write(
	"public/images/link-cover.svg",
	'<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="gray"/></svg>',
);
write(
	"public/images/albums/link-album/info.json",
	JSON.stringify({
		mode: "external",
		title: "Link album",
		cover: "/images/link-cover.svg",
		tags: ["links"],
		photos: [{ src: "/images/link-cover.svg", alt: "Link cover" }],
	}),
);
markdown(
	"content/posts/link-target.md",
	{ title: "Link target", published: "2026-10-27" },
	"LINK_TARGET_BODY\n\n[Old moment](/moments/#moment-link-moment-12)",
);
for (let index = 1; index <= 12; index++) {
	markdown(
		`content/moments/link-moment-${index}.md`,
		{ published: `2026-10-${27 - index}`, tags: ["links"] },
		index === 1
			? "[设计文档](/posts/link-target/)\n\n[Old moment](/moments/#moment-link-moment-12)"
			: `Link fixture moment ${index}`,
	);
}
