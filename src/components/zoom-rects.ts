const STEPS = 12;

// Los «zoom rects» del Finder clásico: un marco vacío crece a saltos de un elemento a otro.
export function zoomRects(from: Element, to: Element) {
	// En un móvil solo hay una ventana a la vista: el escritorio se quedaría vacío.
	if (matchMedia("(prefers-reduced-motion: reduce), (width < 768px)").matches)
		return;

	const start = from.getBoundingClientRect();
	const end = to.getBoundingClientRect();
	const frame = document.createElement("div");
	frame.className = "pointer-events-none fixed z-1 border-2 border-gray-10";
	document.body.append(frame);

	const side = (name: "left" | "top" | "width" | "height", progress: number) =>
		`${start[name] + (end[name] - start[name]) * progress}px`;

	frame.animate(
		Array.from({ length: STEPS }, (_, step) => {
			// Al cuadrado: los primeros saltos son cortos y los últimos, largos.
			const progress = (step / (STEPS - 1)) ** 2;
			return {
				left: side("left", progress),
				top: side("top", progress),
				width: side("width", progress),
				height: side("height", progress),
			};
		}),
		{ duration: 250, easing: `steps(${STEPS}, jump-none)` },
	).onfinish = () => frame.remove();

	// `opacity` y no `visibility`: mientras tanto el foco y el lector ya entran en la ventana.
	const hidden = to.animate({ opacity: [0, 0] }, 250);

	return () => {
		frame.remove();
		hidden.cancel();
	};
}
