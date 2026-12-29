#!/usr/bin/env bun
/** Prepare a blind routing exercise and score reviewer records without invoking a model. */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { scenarios, type Scenario } from "../evals/cases";

const catalog = function () {
	const root = join(import.meta.dir, "../skills");
	return readdirSync(root).sort().map(function (name) {
		const source = readFileSync(join(root, name, "SKILL.md"), "utf8");
		const header = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(source)?.[1];
		const fields: unknown = header && parse(header);
		if (!fields || typeof fields !== "object" || !("name" in fields) || fields.name !== name
			|| !("description" in fields) || typeof fields.description !== "string" || !fields.description.trim()) {
			throw new Error("Invalid skill metadata for " + name);
		}
		return { name, description: fields.description };
	});
};

const check = function (names: string[]) {
	const ids = new Set<string>();
	const requests = new Set<string>();
	for (const { id, request, expected, nearMiss, quality, scope } of scenarios) {
		if (!/^[a-z0-9-]+$/.test(id) || ids.has(id) || requests.has(request.trim())) throw new Error("Invalid or repeated case " + id);
		if (!request.trim() || !quality.trim() || !scope.trim()) throw new Error("Incomplete case " + id);
		if (new Set(expected).size !== expected.length || expected.some(name => !names.includes(name))
			|| (nearMiss !== undefined && (!names.includes(nearMiss) || expected.includes(nearMiss)))) {
			throw new Error("Invalid selection or near miss for " + id);
		}
		ids.add(id);
		requests.add(request.trim());
	}
	for (const name of names) {
		if (!scenarios.some(s => s.expected.includes(name))) throw new Error("Missing positive case for " + name);
	}
	if (!scenarios.some(s => s.nearMiss) || !scenarios.some(s => s.expected.length > 1) || !scenarios.some(s => !s.expected.length)) {
		throw new Error("Cover near misses, combinations and requests outside the catalog.");
	}
};

const grade = function (value: unknown) {
	return value === "pass" || value === "fail" || value === "unverified";
};

const readResult = function (line: string, index: number) {
	const row: unknown = JSON.parse(line);
	if (!row || typeof row !== "object" || !("id" in row) || typeof row.id !== "string"
		|| !("selected" in row) || !Array.isArray(row.selected)
		|| !row.selected.every((name: unknown): name is string => typeof name === "string" && !!name.trim())
		|| new Set(row.selected).size !== row.selected.length
		|| !("quality" in row) || !grade(row.quality) || !("scope" in row) || !grade(row.scope)
		|| !("evidence" in row) || typeof row.evidence !== "string" || !row.evidence.trim()) {
		throw new Error("Invalid reviewer record on line " + (index + 1));
	}
	return { id: row.id, selected: row.selected, quality: row.quality, scope: row.scope };
};

export const score = function (cases: readonly Pick<Scenario, "id" | "expected">[], results: string) {
	const remaining = new Map(cases.map(s => [s.id, s]));
	let routing = 0, quality = 0, scope = 0;
	const lines = results.trim().split(/\r?\n/).map(function (line, index) {
		const row = readResult(line, index);
		const scenario = remaining.get(row.id);
		if (!scenario) throw new Error("Unexpected or duplicate result " + row.id);
		remaining.delete(row.id);
		const missed = scenario.expected.filter(name => !row.selected.includes(name));
		const extra = row.selected.filter(name => !scenario.expected.includes(name));
		const errors = [
			...(missed.length ? ["missed " + missed.join(", ")] : []),
			...(extra.length ? ["extra " + extra.join(", ")] : []),
		];
		if (!errors.length) routing++;
		if (row.quality === "pass") quality++;
		if (row.scope === "pass") scope++;
		return [row.id, errors.join(", ") || "route pass", "quality " + row.quality, "scope " + row.scope].join(" | ");
	});
	if (remaining.size) throw new Error("Missing results for " + [...remaining.keys()].join(", "));
	lines.push(`Passed out of ${cases.length} | routing ${routing} | quality ${quality} | scope ${scope}`);
	return { lines, passed: [routing, quality, scope].every(count => count === cases.length) };
};

const findCase = function (id: string) {
	const match = scenarios.find(s => s.id === id);
	if (!match) throw new Error("Unknown case " + id);
	return match;
};

const main = function ([command = "list", first, ...rest]: string[]) {
	const skills = catalog();
	check(skills.map(skill => skill.name));
	if (command === "check" && !first) {
		console.log(`Verified ${scenarios.length} evaluation cases across ${skills.length} skills. No model runs.`);
	} else if (command === "list" && !first) {
		for (const scenario of scenarios) console.log(scenario.id + "\t" + scenario.request);
	} else if (command === "prompt" && first && !rest.length) {
		const { request } = findCase(first);
		console.log("Select all applicable personal skills for this request using only the descriptions below.");
		console.log("Return a JSON array of skill names or [] if none apply. Do not use tools or execute the request.\n");
		for (const skill of skills) console.log(skill.name + " — " + skill.description);
		console.log("\nRequest\n" + request);
	} else if (command === "rubric" && first && !rest.length) {
		console.log(JSON.stringify(findCase(first), null, 2));
	} else if (command === "score" && first) {
		if (new Set(rest).size !== rest.length) throw new Error("Duplicate case in score request");
		const result = score(rest.length ? rest.map(findCase) : scenarios, readFileSync(first, "utf8"));
		console.log(result.lines.join("\n"));
		if (!result.passed) process.exitCode = 1;
	} else {
		throw new Error("Usage: bun run eval:skills [list | prompt ID | rubric ID | score RESULTS.jsonl [ID ...] | check]");
	}
};

if (import.meta.main) {
	try {
		main(Bun.argv.slice(2));
	} catch (error) {
		console.error(error instanceof Error ? error.message : String(error));
		process.exitCode = 2;
	}
}
