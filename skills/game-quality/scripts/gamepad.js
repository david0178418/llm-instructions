// @ts-check
// Load as a classic script before the game starts in a disposable test page.
(function () {
	"use strict";

	/** @type {(ReturnType<typeof makePad> | null)[]} */
	const slots = [null, null, null, null];
	const checkSlot = function (index = 0) {
		if (!Number.isInteger(index) || index < 0 || index >= slots.length) {
			throw new RangeError("Expected a gamepad index from 0 to 3");
		}
	};

	/**
	 * @param {number} index
	 * @param {number[]} held
	 * @param {number[]} axes
	 */
	const makePad = function (index, held, axes) {
		if (held.some(button => !Number.isInteger(button) || button < 0 || button > 16)) {
			throw new RangeError("Expected standard button indices from 0 to 16");
		}
		if (axes.length !== 4 || axes.some(axis => !Number.isFinite(axis) || Math.abs(axis) > 1)) {
			throw new RangeError("Expected four stick axes from -1 to 1");
		}
		return {
			id: "Simulated standard controller " + index,
			index, mapping: "standard", connected: true, timestamp: performance.now(),
			axes: [...axes],
			buttons: Array.from({ length: 17 }, function (_, button) {
				const pressed = held.includes(button);
				return { pressed, touched: pressed, value: Number(pressed) };
			}),
		};
	};

	/** @param {ReturnType<typeof makePad>} pad */
	const notify = function (pad) {
		const event = new Event(pad.connected ? "gamepadconnected" : "gamepaddisconnected");
		Object.defineProperty(event, "gamepad", { value: pad });
		window.dispatchEvent(event);
	};

	/** @param {number[]} [held] */
	const set = function (held = [], axes = [0, 0, 0, 0], index = 0) {
		checkSlot(index);
		const current = slots[index];
		const pad = makePad(index, held, axes);
		if (current) {
			Object.assign(current, pad);
			return;
		}
		slots[index] = pad;
		notify(pad);
	};
	const disconnect = function (index = 0) {
		checkSlot(index);
		const pad = slots[index];
		if (!pad) return;
		slots[index] = null;
		pad.connected = false;
		notify(pad);
	};

	Object.defineProperty(navigator, "getGamepads", { value: () => slots.slice() });
	Object.defineProperty(window, "testPad", { value: { set, disconnect } });
})();
