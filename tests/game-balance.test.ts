import { expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

type Sample = { scenario: string; metric: string; seed: string };
type Observation = Sample & { value: number | boolean };
type Options = { sample?: readonly Sample[]; details?: boolean };
const compare = function (before: readonly Observation[], after: readonly Observation[], options: Options = {}) {
	const directory = mkdtempSync(join(tmpdir(), "balance-"));
	const write = function (name: string, rows: readonly Sample[]) {
		const path = join(directory, name);
		writeFileSync(path, rows.map(row => JSON.stringify(row)).join("\n"));
		return path;
	};
	try {
		const script = join(import.meta.dir, "../skills/game-balance/scripts/compare.ts");
		const args = [write("baseline.jsonl", before), write("candidate.jsonl", after)];
		if (options.sample) args.push("--expect", write("sample.jsonl", options.sample));
		if (options.details) args.push("--details");
		const { exitCode, stdout, stderr } = Bun.spawnSync([process.execPath, script, ...args]);
		return { exitCode, stdout: stdout.toString(), stderr: stderr.toString() };
	} finally {
		rmSync(directory, { recursive: true, force: true });
	}
};

test("matching exports can both omit a seed or an entire planned group", function () {
	const planned = { scenario: "standard", metric: "extracted", seed: "27" };
	const actual = [{ ...planned, value: true }];
	expect(compare(actual, actual, { sample: [planned] }).exitCode).toBe(0);
	for (const missing of [{ ...planned, seed: "28" }, { ...planned, scenario: "hard" }]) {
		const result = compare(actual, actual, { sample: [planned, missing] });
		expect(result.exitCode).toBe(1);
		expect(result.stdout).toBe("");
		expect(result.stderr).toContain(JSON.stringify([missing.scenario, missing.metric, missing.seed]));
	}
	const swapped = [{ ...planned, seed: "28", value: false }];
	const result = compare(swapped, swapped, { sample: [planned] });
	expect(result.exitCode).toBe(1);
	expect(result.stderr).toContain('["standard","extracted","27"]');
	expect(result.stderr).toContain('["standard","extracted","28"]');
	expect(compare(actual, actual, { sample: [planned, planned] }).exitCode).toBe(1);
});

test("unchanged means and true counts can conceal large paired changes and reversals", function () {
	const rows = function (metric: string, values: readonly (number | boolean)[]) {
		return values.map((value, index) => ({ scenario: "standard", metric, seed: String(index), value }));
	};
	const before = [...rows("cost", [100, 10, 3, 0, 0, 0]), ...rows("stranded", [true, false, true, false])];
	const after = [...rows("cost", [0, 0, 0, 3, 10, 100]), ...rows("stranded", [false, true, false, true])].reverse();
	const summary = compare(before, after);
	expect(summary.exitCode, summary.stderr).toBe(0);
	const original: unknown = JSON.parse(summary.stdout);
	expect(original).toEqual([
		{ scenario: "standard", metric: "cost", count: 6, increased: 3, decreased: 3, unchanged: 0,
			beforeMean: 113 / 6, afterMean: 113 / 6, minChange: { seed: "0", delta: -100 }, maxChange: { seed: "5", delta: 100 } },
		{ scenario: "standard", metric: "stranded", count: 4, increased: 2, decreased: 2, unchanged: 0,
			beforeTrue: 2, afterTrue: 2, firstFalseToTrue: "1", firstTrueToFalse: "0" },
	]);
	const report = compare(before, after, { details: true });
	expect(report.exitCode, report.stderr).toBe(0);
	const result: unknown = JSON.parse(report.stdout);
	expect(result).toMatchObject([
		{ details: {
			deltaPercentiles: { p10: -55, p50: 0, p90: 55 },
			largestDecreases: [{ seed: "0", before: 100, after: 0, delta: -100 }, { seed: "1" }, { seed: "2" }],
			largestIncreases: [{ seed: "5", before: 0, after: 100, delta: 100 }, { seed: "4" }, { seed: "3" }],
		} },
		{ details: { falseToTrueSeeds: ["1", "3"], trueToFalseSeeds: ["0", "2"] } },
	]);
});
