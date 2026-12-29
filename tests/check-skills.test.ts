import { expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { checkSkills } from "../scripts/check-skills";

const catalog = function (run: (root: string, write: (path: string, body: string) => void) => void) {
	const root = mkdtempSync(join(tmpdir(), "skill-catalog-"));
	const write = function (path: string, body: string) {
		const target = join(root, path);
		mkdirSync(dirname(target), { recursive: true });
		writeFileSync(target, body);
	};
	try {
		write("README.md", "## Choosing a skill\n[one](skills/one/SKILL.md)\n[two](skills/two/SKILL.md)");
		for (const name of ["one", "two"]) {
			write("skills/" + name + "/SKILL.md", [
				"---", "name: " + name, "description: Check a report", "---",
				"[Shared](../one/references/report.md#known-limits)",
				"```", "[Example](missing.md)", "```",
			].join("\n"));
		}
		run(root, write);
	} finally {
		rmSync(root, { recursive: true, force: true });
	}
};

test("both consumers detect a missing shared guide or renamed section", function () {
	catalog(function (root, write) {
		const broken = function () {
			const errors = checkSkills(root).join("\n");
			for (const name of ["one", "two"]) {
				expect(errors).toContain("skills/" + name + "/SKILL.md:");
			}
		};
		broken();
		write("skills/one/references/report.md", "# Limits");
		broken();
		write("skills/one/references/report.md", "# Known limits\n[Run](../scripts/report.ts)");
		write("skills/one/scripts/report.ts", "console.log(1)");
		expect(checkSkills(root)).toEqual([]);
		write("skills/one/references/report.md", "# Known limits");
		expect(checkSkills(root).join("\n")).toContain("scripts/report.ts");
	});
});

test("abandoned reference cycles and fenced examples cannot keep helpers reachable", function () {
	catalog(function (root, write) {
		write("skills/one/references/report.md", "# Known limits");
		write("skills/two/references/a.md", "[B](b.md)");
		write("skills/two/references/b.md", "[A](a.md)");
		write("skills/two/scripts/old.ts", "console.log(1)");
		const errors = checkSkills(root).join("\n");
		expect(errors).toContain("references/a.md");
		expect(errors).toContain("references/b.md");
		expect(errors).toContain("scripts/old.ts");
	});
});

test("duplicate YAML keys and stale names in the catalog and launcher are caught together", function () {
	catalog(function (root, write) {
		write("skills/one/references/report.md", "# Known limits");
		write("skills/two/SKILL.md", "---\nname: old\nname: two\ndescription: A skill\n---\nInstructions");
		write("README.md", "## Choosing a skill\n[one](skills/one/SKILL.md)\n[old](skills/two/SKILL.md)");
		write("skills/two/agents/openai.yaml", [
			"interface:", "  display_name: Two", "  short_description: Check the reported results",
			"  default_prompt: Use $two-old to read the report.",
		].join("\n"));
		const errors = checkSkills(root).join("\n");
		expect(errors).toContain("skills/two/SKILL.md:");
		expect(errors).toContain("README.md:");
		expect(errors).toContain("default_prompt");
	});
});

test("a nested skill cannot pass validation when deployment would miss it", function () {
	catalog(function (root, write) {
		write("skills/one/references/report.md", "# Known limits\n[Broken](#known-limits#old)\n[Bad](report.md/no)");
		write("skills/two/three/SKILL.md", "---\nname: three\ndescription: Nested skill\n---\nRead the report");
		const errors = checkSkills(root).join("\n");
		expect(errors).toContain("skills/two/three/SKILL.md");
		expect(errors).toContain("#known-limits#old");
		expect(errors).toContain("report.md/no");
	});
});
