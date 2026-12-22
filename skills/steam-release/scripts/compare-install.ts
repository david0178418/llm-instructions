#!/usr/bin/env bun
import { createHash } from "node:crypto";
import { createReadStream, realpathSync, statSync } from "node:fs";
import { isAbsolute, relative, resolve, sep } from "node:path";

const inside = function (root: string, path: string) {
	const local = relative(root, path);
	return local && !isAbsolute(local) && local !== ".." && !local.startsWith(".." + sep);
};

const inspect = async function (root: string, file: string) {
	const path = resolve(root, file);
	if (isAbsolute(file) || !inside(root, path)) throw new Error(`Expected a path inside the package: ${file}`);
	let target: string;
	try { target = realpathSync(path); }
	catch (error) {
		if (error instanceof Error && "code" in error && error.code === "ENOENT") return null;
		throw error;
	}
	if (!inside(root, target)) throw new Error(`Path resolves outside its root: ${file}`);
	const stats = statSync(target);
	if (!stats.isFile()) throw new Error(`Expected a regular file: ${file}`);
	const hash = createHash("sha256");
	for await (const chunk of createReadStream(target)) hash.update(chunk);
	return {
		sha256: hash.digest("hex"),
		executeBits: process.platform === "win32" ? null : (stats.mode & 0o111).toString(8),
	};
};

const main = async function () {
	const [staged, installed, ...files] = Bun.argv.slice(2);
	if (!staged || !installed || !files.length) {
		throw new Error("Usage: bun compare-install.ts PACKAGE_DIR INSTALL_DIR RELATIVE_FILE...");
	}
	const source = realpathSync(staged);
	const destination = realpathSync(installed);
	if (source === destination || !statSync(source).isDirectory() || !statSync(destination).isDirectory()) {
		throw new Error("Select distinct package and installation directories");
	}
	const results = [];
	for (const file of files) {
		const expected = await inspect(source, file);
		const actual = await inspect(destination, file);
		const match = expected !== null && actual !== null &&
			expected.sha256 === actual.sha256 && expected.executeBits === actual.executeBits;
		results.push({ file, expected, actual, match });
	}
	console.log(JSON.stringify(results, null, 2));
	if (results.some(result => !result.match)) process.exitCode = 1;
};

try { await main(); }
catch (error) {
	console.error(error instanceof Error ? error.message : error);
	process.exitCode = 2;
}
