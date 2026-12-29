import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";

const source = readFileSync(join(import.meta.dir, "../skills/game-quality/scripts/response.js"), "utf8");

// Control the gap between input and the next frame without relying on CI timing.
const trial = async function (alreadyVisible: boolean, windowMs: number) {
	let now = 0;
	let visible = false;
	let draw: (() => void) | undefined;
	const page: EventTarget & {
		armResponse?: (options: { event: string; match: () => boolean; visual: () => boolean; windowMs: number }) =>
			{ ready: boolean; result: Promise<unknown> };
	} = Object.assign(new EventTarget(), { setTimeout, clearTimeout });
	runInNewContext(source, {
		window: page, document: new EventTarget(), performance: { now: () => now },
		requestAnimationFrame(callback: () => void) { draw = callback; },
		cancelAnimationFrame() { draw = undefined; },
	});
	if (!page.armResponse) throw new Error("Missing response helper");
	page.addEventListener("keydown", function () {
		visible = true;
		now += 110;
	}, true);
	const probe = page.armResponse({ event: "keydown", match: () => true, visual: () => visible, windowMs });
	for (let i = 0; !probe.ready && i < 10; i++) {
		now += 16;
		draw?.();
	}
	visible = alreadyVisible;
	const input = new Event("keydown");
	Object.defineProperty(input, "timeStamp", { value: now });
	now += 10; // Browser input queue before dispatch.
	page.dispatchEvent(input);
	draw?.();
	return probe.result;
};

test("a pre-existing cue cannot win a latency comparison against a genuine response", async function () {
	expect(await trial(true, 500)).toMatchObject({ visual: { status: "active at input", observedMs: null } });
	expect(await trial(false, 500)).toMatchObject({ visual: { status: "observed", observedMs: 120 } });
	expect(await trial(false, 55)).toMatchObject({ visual: { status: "no samples in window", observedMs: null } });
});
