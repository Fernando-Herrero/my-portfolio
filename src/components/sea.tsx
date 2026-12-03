"use client";

import { useEffect, useRef, useState } from "react";

import boatStyles from "./sea-boat.module.css";
import { HEROES } from "./sea-heroes";
import heroStyles from "./sea-heroes.module.css";
import { useLogPoseCourse } from "./sea-logpose";
import skyStyles from "./sea-sky.module.css";
import {
	BOAT,
	CLOUD,
	DISC,
	GULLS,
	LIGHTHOUSE,
	Sprite,
	STAR,
} from "./sea-sprite";
import { useSteer } from "./sea-steer";
import { useTricks } from "./sea-tricks";
import styles from "./sea.module.css";

export function Sea() {
	const boat = useRef<HTMLDivElement>(null);
	const light = useRef<HTMLDivElement>(null);
	const flyer = useRef<HTMLDivElement>(null);
	const [isAwake, setIsAwake] = useState(true);
	const isBound = useLogPoseCourse();
	const { isSteering, isNear } = useSteer(boat);
	const dip = useTricks(boat, light, flyer);
	const hero = HEROES[(dip.count - 1) % HEROES.length];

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
				<div className={skyStyles.disc}>
					<Sprite art={DISC} />
				</div>
				<div className={skyStyles.cloud}>
					<Sprite art={CLOUD} />
				</div>
				<div className={skyStyles.cloud}>
					<Sprite art={CLOUD} />
				</div>
				<div className={skyStyles.cloud}>
					<Sprite art={CLOUD} />
				</div>
				<div className={styles.ramp} />
				<div className={styles.ramp} />
				<div ref={flyer} className={skyStyles.flyer}>
					<Sprite art={STAR} />
					<Sprite art={GULLS} />
				</div>
			</div>
			<div className={styles.water}>
				<div className={styles.ramp} />
				<div className={styles.ramp} />
				<div className={styles.glints} />
				{hero && (
					<div
						// Otra clave, otro elemento: la animación empieza de nuevo.
						key={dip.count}
						className={heroStyles.hero}
						style={{ left: dip.x, top: dip.y }}
						// Si no, dormiría al mar antes de tiempo.
						onAnimationEnd={(event) => event.stopPropagation()}
					>
						<Sprite art={hero} />
					</div>
				)}
				<div ref={light} className={boatStyles.light}>
					<Sprite art={LIGHTHOUSE} />
				</div>
				<div ref={boat} className={boatStyles.boat}>
					<Sprite art={BOAT} />
				</div>
			</div>
		</div>
	);
}
