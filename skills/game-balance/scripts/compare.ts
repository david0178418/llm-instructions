#!/usr/bin/env bun
// Pair independent exports so the two builds need no shared simulation runtime.
import { readFileSync } from "node:fs";

type Value = number | boolean;
type Observation = { scenario: string; metric: string; seed: string; value: Value };
type Series = {
	readonly scenario: string;
	readonly metric: string;
	readonly values: Map<string, Value>;
};

const label = function (value: unknown): value is string {
	return typeof value === "string" && value.trim().length > 0;
};

const isObservation = function (row: unknown): row is Observation {
	if (!row || typeof row !== "object") return false;
	return "scenario" in row && label(row.scenario)
		&& "metric" in row && label(row.metric)
		&& "seed" in row && label(row.seed)
		&& "value" in row && (typeof row.value === "boolean" || (typeof row.value === "number" && Number.isFinite(row.value)));
};

const readSeries = function (path: string) {
	const groups = new Map<string, Series>();
	for (const [index, line] of readFileSync(path, "utf8").split("\n").entries()) {
		if (!line.trim()) continue;
		const location = `${path}:${index + 1}`;
		let row: unknown;
		try { row = JSON.parse(line); }
		catch { throw new Error(`${location} Invalid JSON`); }
		if (!isObservation(row)) {
			throw new Error(`${location} Expected scenario, metric and seed strings plus a boolean or finite numeric value`);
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

const compare = function (baseline: Series, candidate: Series) {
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
	}
	if (count !== candidate.values.size) throw new Error(`Extra candidate seeds for ${context}`);
	if (![before, after, min?.delta, max?.delta].every(Number.isFinite)) {
		throw new Error(`Numerical overflow for ${context}`);
	}
	const paired = { scenario, metric, count, increased, decreased, unchanged: count - increased - decreased };
	if (binary) {
		return { ...paired, beforeTrue: before, afterTrue: after,
			firstFalseToTrue: max?.delta === 1 ? max.seed : null, firstTrueToFalse: min?.delta === -1 ? min.seed : null };
	}
	return { ...paired, beforeMean: before / count, afterMean: after / count, minChange: min, maxChange: max };
};

const main = function () {
	const [before, after, extra] = Bun.argv.slice(2);
	if (!before || !after || extra !== undefined) throw new Error("Usage: bun compare.ts BASELINE.jsonl CANDIDATE.jsonl");
	const baseline = readSeries(before);
	const candidate = readSeries(after);
	const results = Array.from(baseline, function ([key, series]) {
		const match = candidate.get(key);
		if (!match) throw new Error(`Missing candidate group ${key}`);
		return compare(series, match);
	});
	if (baseline.size !== candidate.size) throw new Error("Extra scenario or metric in candidate");
	console.log(JSON.stringify(results, null, 2));
};

try { main(); }
catch (error) {
	console.error(error instanceof Error ? error.message : error);
	process.exitCode = 1;
}
