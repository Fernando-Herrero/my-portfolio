// 555-0142 en tonos DTMF (fila, columna): el rango 555-01xx está reservado para ficción
const NUMBER: [number, number][] = [
	[770, 1336],
	[770, 1336],
	[770, 1336],
	[941, 1336],
	[697, 1209],
	[770, 1209],
	[697, 1336],
];

export function playModem(seconds: number): () => void {
	try {
		const ctx = new AudioContext();
		void ctx.resume().catch(() => {});
		const at = (part: number) => 0.02 + part * seconds;
		// la suma de niveles que suenan a la vez no pasa de 1: el pico ronda 0,4 como mucho
		const master = new GainNode(ctx, { gain: 0.4 });
		// banda telefónica: fuera graves y agudos molestos
		const bus = new BiquadFilterNode(ctx, {
			type: "highpass",
			frequency: 300,
			Q: 0.5,
		});
		bus
			.connect(
				new BiquadFilterNode(ctx, { type: "lowpass", frequency: 3000, Q: 0.5 }),
			)
			.connect(master)
			.connect(ctx.destination);

		const play = (
			source: AudioScheduledSourceNode,
			from: number,
			to: number,
			level: number,
		) => {
			const envelope = new GainNode(ctx, { gain: 0 });
			envelope.gain.setValueAtTime(0, at(from));
			envelope.gain.linearRampToValueAtTime(level, at(from) + 0.005);
			envelope.gain.setValueAtTime(level, at(to) - 0.005);
			envelope.gain.linearRampToValueAtTime(0, at(to));
			source.connect(envelope).connect(bus);
			source.start(at(from));
			source.stop(at(to));
		};
		const tone = (
			frequency: number,
			from: number,
			to: number,
			level: number,
			type: OscillatorType = "sine",
		) => {
			const oscillator = new OscillatorNode(ctx, { type, frequency });
			play(oscillator, from, to, level);
			return oscillator;
		};
		const hiss = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
		hiss
			.getChannelData(0)
			.forEach((_, i, samples) => (samples[i] = Math.random() * 2 - 1));
		const noise = (from: number, to: number, level: number) =>
			play(
				new AudioBufferSourceNode(ctx, { buffer: hiss, loop: true }),
				from,
				to,
				level,
			);
		// portadora que salta ±100 Hz al azar, como los bits de un V.21
		const carrier = (
			center: number,
			from: number,
			to: number,
			level: number,
		) => {
			const { frequency } = tone(center, from, to, level);
			for (let t = at(from); t < at(to); t += 0.02)
				frequency.setValueAtTime(
					center + (Math.random() < 0.5 ? -100 : 100),
					t,
				);
		};

		noise(0, 0.96, 0.03); // ruido de línea de fondo
		tone(425, 0, 0.14, 0.4); // tono de línea español
		NUMBER.forEach(([row, column], i) => {
			tone(row, 0.16 + i * 0.032, 0.18 + i * 0.032, 0.3);
			tone(column, 0.16 + i * 0.032, 0.18 + i * 0.032, 0.3);
		});
		tone(2100, 0.42, 0.54, 0.3); // contestación
		carrier(1750, 0.55, 0.68, 0.3);
		carrier(1080, 0.6, 0.68, 0.3);
		tone(1200, 0.68, 0.78, 0.25);
		tone(2400, 0.68, 0.78, 0.25);
		noise(0.68, 0.78, 0.2);
		noise(0.78, 0.96, 0.5); // siseo final
		tone(1800, 0.78, 0.96, 0.15);
		noise(0.96, 1, 0.5); // chispazo
		tone(100, 0.96, 1, 0.3, "sawtooth");

		let stopped = false;
		const stop = () => {
			if (stopped) return;
			stopped = true;
			clearTimeout(timer);
			document.removeEventListener("visibilitychange", stop);
			master.gain.setTargetAtTime(0, ctx.currentTime, 0.005);
			setTimeout(() => void ctx.close().catch(() => {}), 50);
		};
		const timer = setTimeout(stop, seconds * 1000 + 100);
		// se llama dentro de un clic, así que el primer cambio es siempre a oculta
		document.addEventListener("visibilitychange", stop);
		return stop;
	} catch {
		return () => {};
	}
}
