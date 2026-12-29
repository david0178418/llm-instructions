#!/usr/bin/env bun
// Pair independent exports so the two builds need no shared simulation runtime.
import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";

type Value = number | boolean;
type Sample = { scenario: string; metric: string; seed: string };
type NumericChange = { seed: string; before: number; after: number; delta: number };
type Series = {
	readonly scenario: string;
	readonly metric: string;
	readonly values: Map<string, Value>;
};

const label = function (value: unknown): value is string {
	return typeof value === "string" && value.trim().length > 0;
};

const isValue = function (value: unknown): value is Value {
	return typeof value === "boolean" || (typeof value === "number" && Number.isFinite(value));
};

const isSample = function (row: unknown): row is Sample {
	if (!row || typeof row !== "object") return false;
	return "scenario" in row && label(row.scenario)
		&& "metric" in row && label(row.metric)
		&& "seed" in row && label(row.seed);
};

const readRows = function* (path: string) {
	for (const [index, line] of readFileSync(path, "utf8").split("\n").entries()) {
		if (!line.trim()) continue;
		const location = `${path}:${index + 1}`;
		let row: unknown;
		try { row = JSON.parse(line); }
		catch { throw new Error(`${location} Invalid JSON`); }
		if (!isSample(row)) throw new Error(`${location} Expected scenario, metric and seed strings`);
		yield { row, location };
	}
};

const readSeries = function (path: string) {
	const groups = new Map<string, Series>();
	for (const { row, location } of readRows(path)) {
		if (!("value" in row) || !isValue(row.value)) {
			throw new Error(`${location} Expected a boolean or finite numeric value`);
		}
		const { scenario, metric, seed, value } = row;
		const key = JSON.stringify([scenario, metric]);
		const series = groups.get(key) ?? { scenario, metric, values: new Map<string, Value>() };
		if (series.values.has(seed)) throw new Error(`${location} Duplicate ${key} seed ${seed}`);
		series.values.set(seed, value);
		groups.set(key, series);
	}
	if (!groups.size) throw new Error(`No observations in ${path}`);
	return groups;
};

// Once the two exports match, checking either against the plan proves coverage for both.
const verifySample = function (path: string, baseline: ReadonlyMap<string, Series>) {
	const planned = new Set<string>();
	for (const { row, location } of readRows(path)) {
		if ("value" in row) throw new Error(`${location} Expected a planned case without a value`);
		const key = JSON.stringify([row.scenario, row.metric, row.seed]);
		if (planned.has(key)) throw new Error(`${location} Duplicate planned case ${key}`);
		planned.add(key);
	}
	if (!planned.size) throw new Error(`No planned cases in ${path}`);
	let unexpected: string | undefined;
	for (const { scenario, metric, values } of baseline.values()) {
		for (const seed of values.keys()) {
			const key = JSON.stringify([scenario, metric, seed]);
			if (!planned.delete(key)) unexpected ??= key;
		}
	}
	const [missing] = planned;
	const problems = [];
	if (missing) problems.push(`Missing planned case ${missing} in both exports`);
	if (unexpected) problems.push(`Unexpected case ${unexpected}`);
	if (problems.length) throw new Error(problems.join("\n"));
};

const numericDetails = function (changes: NumericChange[]) {
	changes.sort(function (a, b) {
		if (a.delta !== b.delta) return a.delta - b.delta;
		return a.seed < b.seed ? -1 : a.seed > b.seed ? 1 : 0;
	});
	const percentile = function (percent: number) {
		const index = (changes.length - 1) * percent / 100;
		const lower = changes[Math.floor(index)];
		const upper = changes[Math.ceil(index)];
		if (!lower || !upper) throw new Error("Cannot summarize an empty sample");
		if (lower.delta === upper.delta) return lower.delta;
		const weight = index - Math.floor(index);
		return lower.delta * (1 - weight) + upper.delta * weight;
	};
	return {
		deltaPercentiles: { p10: percentile(10), p50: percentile(50), p90: percentile(90) },
		largestDecreases: changes.slice(0, 3).filter(change => change.delta < 0),
		largestIncreases: changes.slice(-3).reverse().filter(change => change.delta > 0),
	};
};

const compare = function (baseline: Series, candidate: Series, details: boolean) {
	const { scenario, metric, values } = baseline;
	const count = values.size;
	const context = JSON.stringify([scenario, metric]);
	let binary: boolean | undefined;
	let before = 0;
	let after = 0;
	let increased = 0;
	let decreased = 0;
	type Change = { seed: string; delta: number };
	let min: Change | undefined;
	let max: Change | undefined;
	const changes: NumericChange[] = [];
	const falseToTrueSeeds: string[] = [];
	const trueToFalseSeeds: string[] = [];
	for (const [seed, a] of values) {
		const b = candidate.values.get(seed);
		if (b === undefined) throw new Error(`Missing candidate ${context} seed ${seed}`);
		binary ??= typeof a === "boolean";
		if (typeof a !== typeof b || (typeof a === "boolean") !== binary) {
			throw new Error(`Mixed types for ${context} seed ${seed}`);
		}
		before += Number(a);
		after += Number(b);
		const delta = Number(b) - Number(a);
		if (delta > 0) increased++;
		if (delta < 0) decreased++;
		if (!min || delta < min.delta) min = { seed, delta };
		if (!max || delta > max.delta) max = { seed, delta };
		if (details) {
			if (typeof a === "number" && typeof b === "number") changes.push({ seed, before: a, after: b, delta });
			else if (delta > 0) falseToTrueSeeds.push(seed);
			else if (delta < 0) trueToFalseSeeds.push(seed);
		}
	}
	if (count !== candidate.values.size) throw new Error(`Extra candidate seeds for ${context}`);
	if (![before, after, min?.delta, max?.delta].every(Number.isFinite)) {
		throw new Error(`Numerical overflow for ${context}`);
	}
	const paired = { scenario, metric, count, increased, decreased, unchanged: count - increased - decreased };
	if (binary) {
		return { ...paired, beforeTrue: before, afterTrue: after,
			firstFalseToTrue: max?.delta === 1 ? max.seed : null, firstTrueToFalse: min?.delta === -1 ? min.seed : null,
			details: details ? { falseToTrueSeeds: falseToTrueSeeds.sort(), trueToFalseSeeds: trueToFalseSeeds.sort() } : undefined };
	}
	return { ...paired, beforeMean: before / count, afterMean: after / count, minChange: min, maxChange: max,
		details: details ? numericDetails(changes) : undefined };
};

const main = function () {
	const args = Bun.argv.slice(2);
	const { values, positionals } = parseArgs({
		// The original two positional paths may start with a dash.
		args: args.length === 2 ? ["--", ...args] : args,
		allowPositionals: true,
		options: { expect: { type: "string", multiple: true }, details: { type: "boolean" } },
	});
	const [before, after, extra] = positionals;
	const [sample, duplicate] = values.expect ?? [];
	if (!before || !after || extra !== undefined || sample === "" || duplicate !== undefined) {
		throw new Error("Usage: bun compare.ts BASELINE.jsonl CANDIDATE.jsonl [--expect SAMPLE.jsonl] [--details]");
	}
	const baseline = readSeries(before);
	const candidate = readSeries(after);
	const results = Array.from(baseline, function ([key, series]) {
		const match = candidate.get(key);
		if (!match) throw new Error(`Missing candidate group ${key}`);
		return compare(series, match, values.details ?? false);
	});
	if (baseline.size !== candidate.size) throw new Error("Extra scenario or metric in candidate");
	if (sample) verifySample(sample, baseline);
	console.log(JSON.stringify(results, null, 2));
};

try { main(); }
catch (error) {
	console.error(error instanceof Error ? error.message : error);
	process.exitCode = 1;
}
