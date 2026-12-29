#!/usr/bin/env bun
/** Check the source catalog offline, before installing any links. */
import { existsSync, lstatSync, readFileSync, readdirSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve } from "node:path";
import { parse } from "yaml";

type Report = (message: string) => void;
type Link = { label: string; href: string; catalog: boolean };
type Document = { headings: Set<string>; links: Link[] };

const record = function (value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
};
const text = function (value: unknown): value is string {
	return typeof value === "string" && value.trim().length > 0;
};
const isFile = function (path: string) {
	// A malformed link can descend through a regular file, which makes lstat throw ENOTDIR.
	return existsSync(path) && lstatSync(path).isFile();
};

const readYaml = function (source: string, report: Report) {
	try {
		const value: unknown = parse(source);
		if (record(value)) return value;
		report("Expected a YAML mapping");
	} catch (error) {
		report(error instanceof Error ? error.message : String(error));
	}
	return undefined;
};

const skillBody = function (source: string, name: string, report: Report) {
	const header = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(source);
	if (!header?.[1]) {
		report("Missing YAML frontmatter");
		return source;
	}
	const fields = readYaml(header[1], report);
	if (fields) {
		if (fields.name !== name) report("Expected name " + name + " to match the directory");
		const description = fields.description;
		if (!text(description) || description.length > 1024 || /[<>]|^\s*\[TODO:/.test(description)) {
			report("Expected a description of 1–1024 characters without angle brackets or placeholders");
		}
		for (const key of Object.keys(fields)) {
			if (!["name", "description", "license", "allowed-tools", "metadata"].includes(key)) {
				report("Unknown frontmatter field " + key);
			}
		}
	}
	const body = source.slice(header[0].length);
	if (!body.trim()) report("Missing skill instructions");
	return body;
};

const checkInterface = function (source: string, name: string, directory: string, report: Report) {
	const config = readYaml(source, report);
	if (!config) return;
	const ui = config.interface;
	if (!record(ui)) return report("Missing interface mapping");
	if (!text(ui.display_name)) report("Missing display_name");
	const summary = ui.short_description;
	if (!text(summary) || summary.trim().length < 25 || summary.length > 64) {
		report("Expected a short_description of 25–64 characters");
	}
	const prompt = ui.default_prompt;
	if (prompt !== undefined && (!text(prompt) || !prompt.match(/\$[\w-]+/g)?.includes("$" + name))) {
		report("default_prompt must mention $" + name);
	}
	if (ui.brand_color !== undefined && (!text(ui.brand_color) || !/^#[0-9a-f]{6}$/i.test(ui.brand_color))) {
		report("Invalid brand_color");
	}
	for (const key of ["icon_small", "icon_large"]) {
		const path = ui[key];
		if (path === undefined) continue;
		if (!text(path) || isAbsolute(path) || !resolve(directory, path).startsWith(directory + "/")
			|| !isFile(resolve(directory, path))) {
			report("Expected " + key + " to reference an asset in this skill");
		}
	}
	const policy = config.policy;
	if (policy !== undefined && (!record(policy) || typeof policy.allow_implicit_invocation !== "boolean")) {
		report("Expected a boolean policy.allow_implicit_invocation");
	}
};

// Let the same Markdown parser handle fenced examples, reference links and duplicate heading IDs.
const markdown = function (source: string): Document {
	const headings = new Set<string>();
	const links: Link[] = [];
	let inCatalog = false;
	Bun.markdown.render(source, {
		heading(_, { id, level }) {
			if (id) headings.add(id);
			if (level <= 2) inCatalog = id === "choosing-a-skill";
			return null;
		},
		link(label, { href }) {
			links.push({ label, href, catalog: inCatalog });
			return null;
		},
		image(label, { src }) {
			links.push({ label, href: src, catalog: false });
			return null;
		},
	}, { headings: { ids: true } });
	return { headings, links };
};

export const checkSkills = function (directory: string): string[] {
	const root = resolve(directory);
	const errors: string[] = [];
	const at = function (file: string): Report {
		return function (message) { errors.push(file + ": " + message); };
	};
	const read = function (file: string) { return readFileSync(join(root, file), "utf8"); };
	const docs = new Map<string, Document>();
	const files = new Set<string>();
	const entries = new Map<string, string>();
	const catalog = new Set<string>();
	const skillDir = join(root, "skills");
	if (!lstatSync(skillDir, { throwIfNoEntry: false })?.isDirectory()) return ["Missing skills directory"];
	if (isFile(join(root, "README.md"))) {
		docs.set("README.md", markdown(read("README.md")));
	} else errors.push("Missing README.md");
	for (const dir of readdirSync(skillDir, { withFileTypes: true })) {
		const name = dir.name;
		const base = join("skills", name);
		if (!dir.isDirectory()) {
			at(base)("Expected a skill directory");
			continue;
		}
		if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64) at(base)("Invalid skill name");
		const entry = join(base, "SKILL.md");
		entries.set(entry, name);
		for (const path of new Bun.Glob("**/*").scanSync({ cwd: join(root, base), onlyFiles: true })) {
			const file = join(base, path);
			files.add(file);
			if (path.endsWith("/SKILL.md")) at(file)("Nested skill will not be deployed as a separate skill");
			if (path === "agents/openai.yaml") checkInterface(read(file), name, join(root, base), at(file));
			if (path.endsWith(".md")) {
				const source = read(file);
				docs.set(file, markdown(entry === file ? skillBody(source, name, at(file)) : source));
			}
		}
		if (!docs.has(entry)) at(entry)("Missing skill entry point");
	}
	if (!entries.size) errors.push("No skills found");

	const edges = new Map<string, Set<string>>();
	for (const [file, doc] of docs) {
		const targets = new Set<string>();
		edges.set(file, targets);
		for (const { href, label, catalog: listed } of doc.links) {
			if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) continue;
			const separator = href.indexOf("#");
			const path = separator < 0 ? href : href.slice(0, separator);
			const fragment = separator < 0 ? "" : href.slice(separator + 1);
			let target: string;
			let anchor: string;
			try {
				const local = decodeURIComponent(path.split("?")[0] ?? "");
				target = local ? relative(root, resolve(root, dirname(file), local)) : file;
				anchor = decodeURIComponent(fragment);
			} catch {
				at(file)("Malformed link " + href);
				continue;
			}
			if (target === ".." || target.startsWith("../") || !isFile(join(root, target))) {
				at(file)("Missing local target " + href);
				continue;
			}
			if (anchor && !docs.get(target)?.headings.has(anchor)) at(file)("Missing heading " + href);
			targets.add(target);
			if (file === "README.md" && listed && entries.has(target)) {
				if (label !== entries.get(target)) at(file)("Wrong catalog label for " + href);
				if (catalog.has(target)) at(file)("Duplicate catalog entry " + href);
				catalog.add(target);
			}
		}
	}

	for (const [entry, name] of entries) {
		if (!catalog.has(entry)) at("README.md")("Missing catalog entry for " + name);
		// A cycle of abandoned references or a link from a different skill cannot make a helper discoverable.
		const base = dirname(entry) + "/";
		const reached = new Set([entry]);
		for (const file of reached) {
			for (const target of edges.get(file) ?? []) {
				if (target.startsWith(base)) reached.add(target);
			}
		}
		for (const file of files) {
			if ((file.startsWith(base + "references/") || file.startsWith(base + "scripts/")) && !reached.has(file)) {
				at(file)("Unreachable from " + entry);
			}
		}
	}
	return errors;
};

if (import.meta.main) {
	const errors = checkSkills(resolve(import.meta.dir, ".."));
	if (errors.length) {
		console.error(errors.join("\n"));
		process.exitCode = 1;
	} else console.log("Skill catalog, metadata and local links verified.");
}
