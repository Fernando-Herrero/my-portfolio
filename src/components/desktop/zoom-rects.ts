const STEPS = 12;

const DURATION = 250;

// Al abrir una ventana desde su icono, según la época (`use-era.ts`):
// 1994, los «zoom rects» del Finder clásico: un marco vacío crece a saltos;
// 2004, un marco redondeado y translúcido que crece suave;
// 2026, la propia ventana sale del icono y crece con un pequeño rebote.
export function zoomRects(from: Element, to: Element) {
	// En un móvil solo hay una ventana a la vista: el escritorio se quedaría vacío.
	if (matchMedia("(prefers-reduced-motion: reduce), (width < 768px)").matches)
		return;

	const start = from.getBoundingClientRect();
	const end = to.getBoundingClientRect();
	const { era } = document.documentElement.dataset;

	if (era === "2026") {
		const x = start.x + start.width / 2 - (end.x + end.width / 2);
		const y = start.y + start.height / 2 - (end.y + end.height / 2);
		const grow = to.animate(
			{
				transform: [
					`translate(${x}px, ${y}px) scale(${start.width / end.width})`,
					"none",
				],
				opacity: [0, 1, 1],
			},
			{ duration: 400, easing: "cubic-bezier(0.3, 1.3, 0.5, 1)" },
		);
		return () => grow.cancel();
	}

	const frame = document.createElement("div");
	frame.className = "pointer-events-none fixed z-1 border-2 border-gray-10";
	if (era === "2004")
		Object.assign(frame.style, {
			borderColor: "var(--iris-8)",
			borderRadius: "8px",
			background: "var(--iris-a3)",
		});
	document.body.append(frame);

	const side = (name: "left" | "top" | "width" | "height", progress: number) =>
		`${start[name] + (end[name] - start[name]) * progress}px`;
	const box = (progress: number) => ({
		left: side("left", progress),
		top: side("top", progress),
		width: side("width", progress),
		height: side("height", progress),
	});

	frame.animate(
		era === "2004"
			? [box(0), box(1)]
			: // Al cuadrado: los primeros saltos son cortos y los últimos, largos.
				Array.from({ length: STEPS }, (_, step) =>
					box((step / (STEPS - 1)) ** 2),
				),
		{
			duration: DURATION,
			easing: era === "2004" ? "ease-in-out" : `steps(${STEPS}, jump-none)`,
		},
	).onfinish = () => frame.remove();

	// `opacity` y no `visibility`: mientras tanto el foco y el lector ya entran en la ventana.
	const hidden = to.animate({ opacity: [0, 0] }, DURATION);

	return () => {
		frame.remove();
		hidden.cancel();
	};
}
