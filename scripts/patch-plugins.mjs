#!/usr/bin/env node
// Local patch (dirkyxf): keep JMAP Email/get batches small so a first sync stays within Cloudflare Workers free CPU/memory limits.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const file = join(dirname(fileURLToPath(import.meta.url)), "..", "packages", "plugin-app-email", "src", "jmap", "constants.ts");
if (!existsSync(file)) {
	console.warn("patch-plugins: plugin-app-email constants not found, skipping");
} else {
	const src = readFileSync(file, "utf8");
	const next = src.replace(/maxObjectsInGet:\s*\d+/, "maxObjectsInGet: 10");
	if (next !== src) writeFileSync(file, next);
	console.log(`patch-plugins: maxObjectsInGet = ${/maxObjectsInGet:\s*(\d+)/.exec(next)?.[1]}`);
}
