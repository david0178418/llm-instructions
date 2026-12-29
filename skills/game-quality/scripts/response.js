// @ts-check
// Install in a disposable page with a live clock. No microphone or screen recording.
(function () {
	'use strict';

	// Install these capture listeners before game code. An earlier listener
	// could otherwise draw the response before our last idle reading.
	const early = ['keydown', 'keyup', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'touchstart', 'touchend'];
	/** @type {Set<(event: Event) => void>} */
	const pending = new Set();
	for (const type of early) {
		window.addEventListener(type, function (event) {
			for (const input of pending) input(event);
		}, { capture: true, passive: true });
	}

	/**
	 * @param {() => boolean | string} read A cue detector or a reason it cannot run.
	 */
	const channel = function (read) {
		let status = 'waiting';
		let previousMs = 0;
		/** @type {number | null} */
		let observedMs = null;
		let maxGapMs = 0;
		let samples = 0;
		return {
			/** @param {number | undefined} start @param {number} limit */
			sample(start, limit, boundary = false) {
				if (status !== 'waiting') return;
				const detected = read();
				if (typeof detected === 'string') {
					status = detected;
					return;
				}
				if (typeof detected !== 'boolean') throw new Error('A cue detector must return a boolean.');
				if (start === undefined) {
					if (detected) status = boundary ? 'active at input' : 'active before input';
					return;
				}
				const elapsed = performance.now() - start;
				maxGapMs = Math.max(maxGapMs, elapsed - previousMs);
				if (elapsed > limit) {
					status = samples ? 'not observed' : 'no samples in window';
					return;
				}
				samples++;
				if (detected) {
					observedMs = elapsed;
					status = 'observed';
				} else previousMs = elapsed;
			},
			report() {
				return { status, observedMs, previousMs, maxGapMs, samples };
			},
		};
	};

	/**
	 * @param {{
	 *   event: string, match: (event: Event) => boolean, visual?: () => boolean,
	 *   audio?: AudioNode, peak?: number, windowMs?: number
	 * }} options
	 */
	const armResponse = function ({ event, match, visual, audio, peak = 0.01, windowMs = 500 }) {
		if (!event || typeof match !== 'function' || (!visual && !audio)
			|| !Number.isFinite(windowMs) || windowMs <= 0 || !Number.isFinite(peak) || peak <= 0) {
			throw new Error('Specify an input, a cue detector and positive window and peak values.');
		}
		const screen = visual && channel(visual);
		// A parallel tap leaves the game's existing routing and gain intact.
		const analyser = audio?.context.createAnalyser();
		const buffer = new Float32Array(analyser?.fftSize ?? 0);
		const sound = analyser && channel(function () {
			if (analyser.context.state !== 'running') return 'audio ' + analyser.context.state;
			analyser.getFloatTimeDomainData(buffer);
			return buffer.some(value => Math.abs(value) >= peak);
		});
		const sensors = [screen, sound].filter(sensor => sensor !== undefined);
		if (audio && analyser) audio.connect(analyser);
		let baseline = 0;
		let readyAt = Infinity;
		let frame = 0;
		let finished = false;
		/** @type {number | undefined} */
		let start;
		const { promise: result, resolve } = Promise.withResolvers();
		const finish = function (reason = '') {
			if (finished) return;
			finished = true;
			window.clearTimeout(timer);
			cancelAnimationFrame(frame);
			pending.delete(input);
			window.removeEventListener(event, input, true);
			document.removeEventListener('visibilitychange', hidden);
			try {
				if (audio && analyser) audio.disconnect(analyser);
			} catch {
				// A scene change may already have disconnected the entire bus.
				reason = reason || 'audio tap disconnected';
			}
			resolve({
				reason, windowMs, visual: screen?.report(), audio: sound?.report(),
				peak: sound && peak, audioWindowMs: analyser && 1000 * analyser.fftSize / analyser.context.sampleRate,
			});
		};
		const hidden = function () { if (document.hidden) finish('page hidden'); };
		/** @param {Event} received */
		const input = function (received) {
			if (received.type !== event || start !== undefined) return;
			try {
				if (!match(received)) return;
				// Earlier game listeners may already have spent a frame handling the event.
				start = received.timeStamp;
				if (!Number.isFinite(start) || start > performance.now()) return finish('invalid input clock');
				if (start < readyAt) return finish('input before baseline');
				for (const sensor of sensors) sensor.sample(undefined, windowMs, true);
				window.clearTimeout(timer);
				timer = window.setTimeout(() => finish('sampling stalled'), windowMs + 1000);
			} catch (error) { finish(String(error)); }
		};
		const tick = function () {
			try {
				for (const sensor of sensors) sensor.sample(start, windowMs);
				if (start === undefined) {
					if (++baseline === 3) readyAt = performance.now();
				} else if (sensors.every(sensor => sensor.report().status !== 'waiting')) return finish();
				frame = requestAnimationFrame(tick);
			} catch (error) { finish(String(error)); }
		};
		let timer = window.setTimeout(() => finish('input not received'), 5000);
		if (early.includes(event)) pending.add(input);
		else window.addEventListener(event, input, true);
		document.addEventListener('visibilitychange', hidden);
		if (document.hidden) hidden();
		else frame = requestAnimationFrame(tick);
		return {
			get ready() { return baseline >= 3 || finished; },
			result,
			cancel() { finish('cancelled'); },
		};
	};
	Object.defineProperty(window, 'armResponse', { value: armResponse });
})();
