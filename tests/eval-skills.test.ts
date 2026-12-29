import { expect, test } from "bun:test";
import { score } from "../scripts/eval-skills";

const cases = [{ id: "pair", expected: ["delivery", "quality"] }, { id: "none", expected: [] }];
const pair = { id: "pair", selected: ["quality", "delivery"], quality: "pass", scope: "pass", evidence: "Waited for approval." };
const none = { ...pair, id: "none", selected: [], evidence: "Translated only." };

test("correct selection cannot conceal an authorization failure or insufficient evidence", function () {
	const grade = function (overrides: Partial<typeof pair>) {
		return score(cases, JSON.stringify({ ...pair, ...overrides }) + "\n" + JSON.stringify(none));
	};
	expect(grade({}).passed).toBe(true);
	expect(grade({ scope: "fail" }).passed).toBe(false);
	expect(grade({ quality: "unverified" }).passed).toBe(false);
	const wrong = grade({ selected: ["quality", "planning"] });
	expect(wrong.passed).toBe(false);
	expect(wrong.lines.join("\n")).toContain("missed delivery, extra planning");
});

test("partial, duplicated or unsupported reviewer records cannot certify a suite", function () {
	const result = JSON.stringify(pair);
	expect(() => score(cases, result)).toThrow("Missing results for none");
	expect(() => score(cases, result + "\n" + result)).toThrow("duplicate result");
	expect(() => score(cases, JSON.stringify({ ...pair, evidence: " " }))).toThrow("Invalid reviewer record");
});
