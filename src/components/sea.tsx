"use client";

import { useEffect, useRef, useState } from "react";

import boatStyles from "./sea-boat.module.css";
import { useLogPoseCourse } from "./sea-logpose";
import { BOAT, LIGHTHOUSE, Sprite } from "./sea-sprite";
import { useSteer } from "./sea-steer";
import styles from "./sea.module.css";

export function Sea() {
	const boat = useRef<HTMLDivElement>(null);
	const [isAwake, setIsAwake] = useState(true);
	const isBound = useLogPoseCourse();
	const { isSteering, isNear } = useSteer(boat);

	useEffect(() => {
		// Cada gesto despierta el mar unos segundos.
		const off = new AbortController();
		const wake = () => setIsAwake(true);
		// «close» es el final del arranque; no burbujea, de ahí la captura.
		for (const type of ["pointerdown", "keydown", "close"])
			document.addEventListener(type, wake, {
				capture: true,
				signal: off.signal,
			});

		// El mar queda detrás de todo y no recibe clics: se mira si han caído en el barco.
		const jump = ({ target, clientX, clientY }: MouseEvent) => {
			const drawing = boat.current?.firstElementChild;
			const box = drawing?.getBoundingClientRect();
			if (!drawing || !box) return;
			// Con margen: el barco se mece y cuesta acertarle.
			if (clientX < box.left - 16 || clientX > box.right + 16) return;
			if (clientY < box.top - 16 || clientY > box.bottom + 16) return;
			// Si hay una ventana o un botón encima, el clic es suyo.
			if (target instanceof Element && target.closest("section, a, button"))
				return;
			if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

			drawing.animate(
				{ translate: ["0 0", "0 -72px", "0 0", "0 -20px", "0 0"] },
				{ duration: 900, easing: "steps(18)" },
			);
		};
		document.addEventListener("click", jump, { signal: off.signal });

		return () => off.abort();
	}, []);

	return (
		<div
			aria-hidden
			className={styles.sea}
			data-awake={isAwake || undefined}
			data-lit={isBound || isNear || undefined}
			data-near={isNear || undefined}
			data-course={isBound ? "bound" : isSteering ? "steering" : "adrift"}
			onAnimationEnd={() => setIsAwake(false)}
			// El mar despierta también cuando el barco pone rumbo.
			onTransitionRun={() => setIsAwake(true)}
		>
			<div className={styles.sky}>
				<div className={styles.ramp} />
				<div className={styles.ramp} />
			</div>
			<div className={styles.water}>
				<div className={styles.ramp} />
				<div className={styles.ramp} />
				<div className={styles.glints} />
				<div className={boatStyles.light}>
					<Sprite art={LIGHTHOUSE} />
				</div>
				<div ref={boat} className={boatStyles.boat}>
					<Sprite art={BOAT} />
				</div>
			</div>
		</div>
	);
}
