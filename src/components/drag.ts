import type { PointerEvent } from "react";

import { WINDOWS } from "@/windows/windows";

export type Place = (typeof WINDOWS)[number]["place"];

/** Mueve la ventana de la barra pulsada; `onDrop`, al soltarla. */
export function drag(
	down: PointerEvent<HTMLElement>,
	target: Element,
	onMove: (place: Place) => void,
	onDrop: () => void,
) {
	const bar = down.currentTarget;
	const box = bar.closest("section")?.getBoundingClientRect();
	const area = bar.closest("main")?.getBoundingClientRect();
	if (!box || !area) return;

	const gripX = down.clientX - box.left;
	const gripY = down.clientY - box.top;

	const move = ({ clientX, clientY }: MouseEvent) => {
		// El punto agarrado no sale del escritorio: siempre se puede volver a coger.
		const pointerX = Math.min(Math.max(clientX, area.left), area.right);
		const x = pointerX - gripX - area.left;
		// Por abajo no se sale: el final de una ventana larga quedaría fuera.
		const bottom = area.height - box.height;
		const y = Math.max(Math.min(clientY - gripY - area.top, bottom), 0);

		// En porcentaje: se recoloca sola si cambia el tamaño de la pantalla.
		onMove({
			x: `${(x / area.width) * 100}%`,
			y: `${(y / area.height) * 100}%`,
		});
	};

	// Safari, si no, selecciona el texto de la página mientras se arrastra.
	down.preventDefault();
	// Al soltar, el clic llega a lo que se pulsó aunque el ratón esté en otro sitio.
	target.setPointerCapture(down.pointerId);
	bar.addEventListener("pointermove", move);
	bar.addEventListener(
		"lostpointercapture",
		() => {
			bar.removeEventListener("pointermove", move);
			onDrop();
		},
		{ once: true },
	);
}
