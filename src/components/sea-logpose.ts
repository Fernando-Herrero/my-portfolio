import { useEffect, useState } from "react";

import { LOGPOSE_URL } from "@/windows/hello.window";

const LINK = `main a[href="${LOGPOSE_URL}"]`;
// Lo que tarda el barco en llegar al faro (`sea-boat.module.css`).
const DELAY = 1200;

/** Si el barco pone rumbo al faro: se señala o enfoca el enlace, o se acaba de pulsar. Cuando LogPose tenga ventana, su dirección se suma aquí. */
export function useLogPoseCourse() {
	const [isPointed, setIsPointed] = useState(false);
	const [isLeaving, setIsLeaving] = useState(false);

	useEffect(() => {
		const off = new AbortController();
		const options = { signal: off.signal };
		let timer = 0;

		const point = () =>
			setIsPointed(
				Boolean(document.querySelector(`${LINK}:is(:hover, :focus-visible)`)),
			);

		// El enlace se abre cuando el barco ya ha llegado; con una tecla modificadora, como siempre.
		const leave = (event: MouseEvent) => {
			const link =
				event.target instanceof Element &&
				event.target.closest<HTMLAnchorElement>(LINK);
			const hasModifier =
				event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
			if (!link || hasModifier) return;
			if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

			event.preventDefault();
			// Una segunda pulsación no vuelve a navegar.
			if (timer) return;
			setIsLeaving(true);
			timer = window.setTimeout(() => location.assign(link.href), DELAY);
		};

		// Al volver con Atrás, la página puede salir de la caché tal como se dejó.
		const reset = () => {
			clearTimeout(timer);
			timer = 0;
			setIsLeaving(false);
			point();
		};

		for (const type of ["pointerover", "pointerout", "focusin", "focusout"])
			document.addEventListener(type, point, options);
		document.addEventListener("click", leave, options);
		addEventListener("pageshow", reset, options);
		return () => {
			off.abort();
			clearTimeout(timer);
		};
	}, []);

	return isPointed || isLeaving;
}
