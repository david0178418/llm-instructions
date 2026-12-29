import { expect, test } from "bun:test";
import { cpSync, mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const hasExportTools = Bun.which("ffprobe") && Bun.which("shasum") && Bun.which("ffmpeg")
	&& Bun.spawnSync(["ffmpeg", "-hide_banner", "-filters"]).stdout.toString().includes(" drawtext ")
	&& Bun.spawnSync(["ffmpeg", "-hide_banner", "-encoders"]).stdout.toString().includes(" libx264 ");

test.skipIf(!hasExportTools)("a late sheet still exports the full clip and fingerprints the reviewed inputs", function () {
	const root = mkdtempSync(join(tmpdir(), "review-"));
	const run = function (command: string[], expected = 0) {
		const { exitCode, stdout, stderr } = Bun.spawnSync(command, { cwd: root });
		expect(exitCode, stderr.toString()).toBe(expected);
		return stdout.toString();
	};
	try {
		const before = join(root, "before");
		mkdirSync(before);
		writeFileSync(join(before, "frames.json"), JSON.stringify({
			scene: "dash", engine: "fixture", gamepad: false, width: 320, height: 180, fps: 62.5,
			labels: ["windup", "start", "contact", "land"],
		}));
		run(["ffmpeg", "-nostdin", "-v", "error", "-f", "lavfi", "-i", "testsrc=size=320x180",
			"-frames:v", "4", "-start_number", "0", "before/%06d.png"]);
		cpSync(before, join(root, "after"), { recursive: true });
		const source = join(root, "game source.js");
		writeFileSync(source, "const seed = 72;");
		const compare = join(import.meta.dir, "../skills/game-quality/scripts/compare.mjs");
		const command = [process.execPath, compare, root, "--export", "--start", "3", "--file", "game source.js"];
		run(command);
		const frames = run(["ffprobe", "-v", "error", "-show_entries", "stream=nb_frames", "-of", "csv=p=0", "pair.mp4"]);
		expect(frames.trim()).toBe("4");
		expect(statSync(join(root, "sheet.png")).size).toBeGreaterThan(0);
		const verify = ["shasum", "-a", "256", "-c", "candidate.sha256"];
		expect(run(verify)).toContain("after/000000.png: OK");
		writeFileSync(source, "const seed = 73;");
		run(command, 1);
		expect(run(verify, 1)).toContain("game source.js: FAILED");
	} finally {
		rmSync(root, { recursive: true, force: true });
	}
});
