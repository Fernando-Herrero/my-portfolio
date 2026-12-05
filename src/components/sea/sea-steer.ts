import { type RefObject, useEffect, useState } from "react";

const KEYS: Record<string, [x: number, y: number]> = {
	ArrowLeft: [-1, 0],
	ArrowRight: [1, 0],
	ArrowUp: [0, -1],
	ArrowDown: [0, 1],
};
// En píxeles por segundo; hacia el horizonte va más despacio, como si estuviera lejos.
const SPEED = { x: 180, y: 90 };
// Donde atraca el barco, junto al faro: el mismo sitio que en `sea-boat.module.css`.
const LIGHT = { x: -76, y: 8, reach: 40 };

const clamp = (value: number, min: number, max: number) =>
	Math.min(Math.max(value, min), max);

/** Las flechas manejan el barco; devuelve si se está moviendo y si ha llegado al faro. */
export function useSteer(boat: RefObject<HTMLElement | null>) {
	const [isSteering, setIsSteering] = useState(false);
	const [isNear, setIsNear] = useState(false);

	useEffect(() => {
		const off = new AbortController();
		const options = { signal: off.signal };
		const held = new Set<string>();
		const position = { x: 0, y: 0 };
		const speed = { x: 0, y: 0 };
		const sea = { left: 0, right: 0, bottom: 0 };
		let frame = 0;
		let last = 0;

		// Una vez por arranque, no en cada fotograma: leer medidas recalcula el diseño.
		const measure = (element: HTMLElement) => {
			const [x = 0, y = 0] = getComputedStyle(element)
				.translate.split(" ")
				.map(parseFloat);
			const water = element.offsetParent;
			Object.assign(position, { x, y });
			sea.left = -element.offsetLeft;
			sea.right = (water?.clientWidth ?? 0) - element.offsetWidth + sea.left;
			sea.bottom = (water?.clientHeight ?? 0) - element.offsetHeight;
		};

		const move = (element: HTMLElement, x: number, y: number) => {
			position.x = clamp(position.x + x, sea.left, sea.right);
			position.y = clamp(position.y + y, 4, sea.bottom);
			// En píxeles enteros: a medias el dibujo se emborrona.
			element.style.setProperty("--x", `${Math.round(position.x)}px`);
			element.style.setProperty("--y", `${Math.round(position.y)}px`);
			if (x) element.style.setProperty("--face", x > 0 ? "1" : "-1");
			setIsNear(
				Math.hypot(position.x - LIGHT.x, position.y - LIGHT.y) < LIGHT.reach,
			);
		};

		const step = (now: number) => {
			const element = boat.current;
			if (!element) return;
			// Tras una pausa larga (pestaña oculta) el barco no da un salto.
			const seconds = Math.min((now - last) / 1000, 0.05);
			last = now;

			let [x, y] = [0, 0];
			for (const key of held) {
				x += KEYS[key]?.[0] ?? 0;
				y += KEYS[key]?.[1] ?? 0;
			}
			// La velocidad persigue a la de las teclas: arranca y frena sin tirones.
			speed.x += (x * SPEED.x - speed.x) * seconds * 6;
			speed.y += (y * SPEED.y - speed.y) * seconds * 6;
			move(element, speed.x * seconds, speed.y * seconds);

			const isMoving = held.size > 0 || Math.hypot(speed.x, speed.y) > 8;
			frame = isMoving ? requestAnimationFrame(step) : 0;
			if (!isMoving) setIsSteering(false);
		};

		const press = (event: KeyboardEvent) => {
			const element = boat.current;
			const [x, y] = KEYS[event.key] ?? [];
			const hasModifier =
				event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
			if (!element || x === undefined || y === undefined || hasModifier) return;
			// En un móvil no hay teclas de flecha.
			if (matchMedia("(pointer: coarse)").matches) return;
			if (document.querySelector("dialog[open]")) return;

			// Las flechas son de quien tiene el foco: un campo, o una ventana cuyo contenido no cabe y se desplaza.
			const target = event.target instanceof Element ? event.target : null;
			const scroller = target?.closest("[tabindex]");
			if (target?.closest("input, textarea, select, [contenteditable]")) return;
			if (scroller && scroller.scrollHeight > scroller.clientHeight) return;

			event.preventDefault();
			if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
				measure(element);
				move(element, x * 8, y * 4);
			} else if (!held.has(event.key)) {
				held.add(event.key);
				if (frame) return;
				measure(element);
				speed.x = speed.y = 0;
				last = performance.now();
				setIsSteering(true);
				frame = requestAnimationFrame(step);
			}
		};

		document.addEventListener("keydown", press, options);
		document.addEventListener("keyup", ({ key }) => held.delete(key), options);
		// Si la ventana pierde el foco con una flecha pulsada, no llega el «keyup».
		addEventListener("blur", () => held.clear(), options);
		return () => {
			off.abort();
			cancelAnimationFrame(frame);
		};
	}, [boat]);

	return { isSteering, isNear };
}
