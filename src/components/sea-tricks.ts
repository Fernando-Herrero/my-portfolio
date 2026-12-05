import { type RefObject, useEffect, useState } from "react";

/** Al pulsar el barco, salta, y si se pulsa otra vez en el aire da un mortal; al pulsar el faro, destella; al pulsar el cielo pasa una estrella o unas gaviotas, y al pulsar el agua se asoma un personaje, cada vez el siguiente. */
// Cada pieza trae un dibujo por época (`Art` en `sea.tsx`): el que se ve es el que tiene caja.
const shown = (piece: Element | null) =>
	[...(piece?.querySelectorAll(":scope > * > *") ?? [])].find(
		(drawing) => drawing.getClientRects().length > 0,
	);

export function useTricks(
	boat: RefObject<HTMLElement | null>,
	light: RefObject<HTMLElement | null>,
	flyer: RefObject<HTMLElement | null>,
) {
	const [dip, setDip] = useState({ count: 0, x: 0, y: 0 });

	useEffect(() => {
		const off = new AbortController();
		let trick: Animation | undefined;

		// El mar queda detrás de todo y no recibe clics: se mira dónde han caído.
		const press = ({ target, clientX, clientY }: MouseEvent) => {
			// Si hay una ventana o un botón encima, el clic es suyo.
			if (target instanceof Element && target.closest("section, a, button"))
				return;
			// En un móvil las ventanas tapan casi toda la escena.
			if (
				matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)")
					.matches
			)
				return;

			const isOn = (element?: Element | null) => {
				const box = element?.getBoundingClientRect();
				// Con margen: el barco se mece y cuesta acertarle.
				return (
					box &&
					clientX >= box.left - 16 &&
					clientX <= box.right + 16 &&
					clientY >= box.top - 16 &&
					clientY <= box.bottom + 16
				);
			};

			const drawing = shown(boat.current);
			if (drawing && isOn(drawing)) {
				const { translate, rotate } = getComputedStyle(drawing);
				trick = drawing.animate(
					trick?.playState === "running"
						? {
								translate: [translate, "0 -120px", "0 0"],
								rotate: [rotate, "-360deg"],
							}
						: { translate: ["0 0", "0 -72px", "0 0", "0 -20px", "0 0"] },
					{ duration: 900, easing: "steps(18)" },
				);
			} else if (light.current && isOn(light.current)) {
				// Dos pulsos lentos: un parpadeo rápido puede sentar mal. El halo de píxeles es de 1994; las otras épocas brillan enteras.
				if (document.documentElement.dataset.era === "1994")
					light.current.animate(
						{ opacity: [1, 1], scale: [1, 2, 1, 2, 1] },
						{ duration: 2400, easing: "steps(24)", pseudoElement: "::after" },
					);
				else
					light.current.animate(
						{
							filter: [
								"none",
								"brightness(1.6)",
								"none",
								"brightness(1.6)",
								"none",
							],
						},
						{ duration: 2400 },
					);
			} else if (flyer.current && isOn(flyer.current.parentElement)) {
				flyer.current.style.left = `${clientX}px`;
				flyer.current.style.top = `${clientY}px`;
				flyer.current.animate(
					{
						opacity: [1, 1, 0],
						translate: ["-50% -50%", "var(--flight)"],
					},
					{ duration: 1600, easing: "steps(32)" },
				);
				// El aleteo de las gaviotas de 1994.
				flyer.current
					.querySelector('[data-only="1994"] > :last-child')
					?.animate(
						{ scale: ["1 1", "1 -1"] },
						{
							duration: 200,
							iterations: 8,
							direction: "alternate",
							easing: "steps(2, jump-none)",
						},
					);
			} else {
				setDip(({ count }) => ({ count: count + 1, x: clientX, y: clientY }));
			}
		};
		document.addEventListener("click", press, { signal: off.signal });

		return () => off.abort();
	}, [boat, light, flyer]);

	return dip;
}
