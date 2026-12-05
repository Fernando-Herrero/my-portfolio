"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

import { useEra } from "@/use-era";

import * as ERA_2004 from "./2004/sea-2004";
import * as ERA_2026 from "./2026/sea-2026";
import { HEROES } from "./heroes";

import boatStyles from "./sea-boat.module.css";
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

export type Part = "disc" | "cloud" | "flyer" | "light" | "boat";

// Cada pieza, dibujada en su época: el CSS de `globals.css` deja ver solo la de la época elegida.
function Art({ part, children }: { part: Part; children: ReactNode }) {
	return (
		<>
			<span data-only="1994" className="contents">
				{children}
			</span>
			<span data-only="2004" className="contents">
				{ERA_2004.ART[part]}
			</span>
			<span data-only="2026" className="contents">
				{ERA_2026.ART[part]}
			</span>
		</>
	);
}

export function Sea() {
	const boat = useRef<HTMLDivElement>(null);
	const light = useRef<HTMLDivElement>(null);
	const flyer = useRef<HTMLDivElement>(null);
	const [isAwake, setIsAwake] = useState(true);
	const isBound = useLogPoseCourse();
	const { isSteering, isNear } = useSteer(boat);
	const dip = useTricks(boat, light, flyer);
	const heroes = HEROES[useEra()];
	const hero = heroes[(dip.count - 1) % heroes.length];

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
			{/* Redondea los píxeles de los muñecos de 2004 (`sea-heroes.module.css`): difumina y vuelve a cortar el borde. */}
			<svg width="0" height="0" className="absolute">
				<filter id="hero-round">
					<feGaussianBlur stdDeviation="1.5" />
					<feComponentTransfer>
						<feFuncA type="discrete" tableValues="0 1" />
					</feComponentTransfer>
				</filter>
			</svg>
			<div className={styles.sky}>
				{/* En un `span`: así no cuentan para el `nth-of-type` de las nubes. */}
				<span className="contents">
					<ERA_2004.Sky />
					<ERA_2026.Sky />
				</span>
				<div className={skyStyles.disc}>
					<Art part="disc">
						<Sprite art={DISC} />
					</Art>
				</div>
				<div className={skyStyles.cloud}>
					<Art part="cloud">
						<Sprite art={CLOUD} />
					</Art>
				</div>
				<div className={skyStyles.cloud}>
					<Art part="cloud">
						<Sprite art={CLOUD} />
					</Art>
				</div>
				<div className={skyStyles.cloud}>
					<Art part="cloud">
						<Sprite art={CLOUD} />
					</Art>
				</div>
				<div data-only="1994" className={styles.ramp} />
				<div data-only="1994" className={styles.ramp} />
				<div ref={flyer} className={skyStyles.flyer}>
					<Art part="flyer">
						<Sprite art={STAR} />
						<Sprite art={GULLS} />
					</Art>
				</div>
			</div>
			<div className={styles.water}>
				<span className="contents">
					<ERA_2004.Water />
					<ERA_2026.Water />
				</span>
				<div data-only="1994" className={styles.ramp} />
				<div data-only="1994" className={styles.ramp} />
				<div data-only="1994" className={styles.glints} />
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
					<Art part="light">
						<Sprite art={LIGHTHOUSE} />
					</Art>
				</div>
				<div ref={boat} className={boatStyles.boat}>
					<Art part="boat">
						<Sprite art={BOAT} />
					</Art>
				</div>
			</div>
			<div data-only="1994" className={styles.scanlines} />
		</div>
	);
}
