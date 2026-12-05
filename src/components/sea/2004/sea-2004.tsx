import { type ReactNode, useId } from "react";

import type { Part } from "../sea";
import art from "./sea-2004-art.module.css";
import styles from "./sea-2004.module.css";

// El mar de 2004: el de 1994 con degradados, brillo de gel, burbujas y destellos. Lo pinta `sea.tsx` solo en esta época.

// Estrella de cuatro puntas con los lados hacia dentro: el destello de la época.
const sparkle = (x: number, y: number, r: number) =>
	`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`;

// El brillo de gel de los botones de entonces: la mitad de arriba, con el borde neto.
function Gloss({ id }: { id: string }) {
	return (
		<linearGradient id={id} x2="0" y2="1">
			<stop
				offset="0"
				stopColor="#fff"
				stopOpacity="0.85"
				className={art.shine}
			/>
			<stop offset="0.48" stopColor="#fff" stopOpacity="0.15" />
			<stop offset="0.5" stopColor="#fff" stopOpacity="0" />
		</linearGradient>
	);
}

function Disc() {
	return (
		<span className={art.disc}>
			<span className={art.orb} />
			<span className={art.flare} />
		</span>
	);
}

const CLOUD =
	"M10 28C3 28 0 24 2 20C4 15 9 14 13 15C14 8 21 5 28 7C32 1 42 0 47 5C52 1 61 2 64 9C70 6 79 8 81 15C88 14 95 18 94 23C93 27 89 28 86 28Z";

function Cloud() {
	// Se pinta tres veces: cada una con sus propios id de degradado.
	const id = useId();
	return (
		<svg className={art.cloud} width="96" height="28" viewBox="0 0 96 28">
			<defs>
				<linearGradient id={`${id}f`} x2="0" y2="1">
					<stop offset="0" className={art.cloudTop} />
					<stop offset="1" className={art.cloudLow} />
				</linearGradient>
				<Gloss id={`${id}g`} />
			</defs>
			<path d={CLOUD} fill={`url(#${id}f)`} />
			<path d={CLOUD} fill={`url(#${id}g)`} />
		</svg>
	);
}

// De noche, estrella fugaz; de día, gaviotas: `sea-sky.module.css` oculta la que no toca.
function Flyer() {
	const id = useId();
	return (
		<>
			<svg className={art.star} width="44" height="22" viewBox="0 0 44 22">
				<linearGradient id={id} gradientUnits="userSpaceOnUse" x2="36" y2="17">
					<stop offset="0" stopColor="#fff" stopOpacity="0" />
					<stop offset="1" stopColor="#fff" />
				</linearGradient>
				<path d="M0 0L37 15L35 19Z" fill={`url(#${id})`} />
				<path d={sparkle(36, 17, 5)} fill="#fff" />
			</svg>
			<svg className={art.gulls} width="64" height="16" viewBox="0 0 64 16">
				<path d="M4 9Q8 3 12 8Q16 3 20 9M27 5Q30 1 33 4Q36 1 39 5M45 12Q49 6 53 11Q57 6 61 12" />
			</svg>
		</>
	);
}

const TOWER = "M23 21H37L41 46H19Z";

function Light() {
	const id = useId();
	return (
		<>
			<span className={art.beam} />
			<span className={art.halo} />
			<svg width="60" height="56" viewBox="0 0 60 56">
				<defs>
					<linearGradient id={`${id}w`}>
						<stop offset="0" stopColor="#c9c9d8" />
						<stop offset="0.35" stopColor="#fff" />
						<stop offset="1" stopColor="#a3a3b8" />
					</linearGradient>
					<linearGradient id={`${id}r`}>
						<stop offset="0" stopColor="#c22d33" />
						<stop offset="0.35" stopColor="#ff6b6b" />
						<stop offset="1" stopColor="#8f1d24" />
					</linearGradient>
					<linearGradient id={`${id}l`} x2="0" y2="1">
						<stop offset="0" stopColor="#fff8d0" />
						<stop offset="1" stopColor="#ffb224" />
					</linearGradient>
					<linearGradient id={`${id}s`} x2="0" y2="1">
						<stop offset="0" stopColor="#8d8ca3" />
						<stop offset="1" stopColor="#4d4c63" />
					</linearGradient>
					<clipPath id={`${id}c`}>
						<path d={TOWER} />
					</clipPath>
					<Gloss id={`${id}g`} />
				</defs>
				<path d="M0 56Q3 47 15 46H45Q57 47 60 56Z" fill={`url(#${id}s)`} />
				<path d={TOWER} fill={`url(#${id}w)`} />
				<g clipPath={`url(#${id}c)`} fill={`url(#${id}r)`}>
					<rect y="26" width="60" height="5" />
					<rect y="36" width="60" height="5" />
				</g>
				<g fill="#2a2638">
					<rect x="27" y="42" width="6" height="5" rx="2.5" />
					<rect x="19" y="18" width="22" height="3" rx="1" />
					<path d="M21 9Q30 -1 39 9Z" />
					<circle cx="30" cy="1.5" r="1.5" />
				</g>
				<rect x="23" y="8" width="14" height="10" fill={`url(#${id}l)`} />
				<rect x="23" y="8" width="14" height="10" fill={`url(#${id}g)`} />
			</svg>
		</>
	);
}

const MAIN = "M29 6C23 17 14 30 5 40H29Z";
const JIB = "M32 9V40H53C46 30 39 19 32 9Z";
const HULL = "M1 44H63Q60 50 54 54H10Q5 52 1 44Z";

// Mirando al faro, como el de píxeles: `sea-boat.module.css` le da la vuelta.
function Boat() {
	const id = useId();
	return (
		<svg className={art.boat} width="64" height="56" viewBox="0 0 64 56">
			<defs>
				<linearGradient id={`${id}s`}>
					<stop offset="0" stopColor="#dfe2fb" />
					<stop offset="1" stopColor="#fff" />
				</linearGradient>
				<linearGradient id={`${id}j`}>
					<stop offset="0" stopColor="#c9ccff" />
					<stop offset="1" stopColor="#8d91ec" />
				</linearGradient>
				<linearGradient id={`${id}h`} x2="0" y2="1">
					<stop offset="0" stopColor="#ff6a5c" />
					<stop offset="0.5" stopColor="#d02a30" />
					<stop offset="1" stopColor="#7d1620" />
				</linearGradient>
				<Gloss id={`${id}g`} />
			</defs>
			<path d="M30 2V44M6 41H30" stroke="#4a3a35" strokeWidth="1.5" />
			<path d="M30 2L40 5L30 8Z" fill="#ffb224" />
			{[MAIN, JIB, HULL].map((d, index) => (
				<g key={d}>
					<path d={d} fill={`url(#${id}${"sjh".charAt(index)})`} />
					<path d={d} fill={`url(#${id}g)`} />
				</g>
			))}
			<path d="M4 47.5H59" stroke="#fff" strokeOpacity="0.7" />
		</svg>
	);
}

export const ART: Partial<Record<Part, ReactNode>> = {
	disc: <Disc />,
	cloud: <Cloud />,
	flyer: <Flyer />,
	light: <Light />,
	boat: <Boat />,
};

// [izquierda %, arriba %, retraso s]: el retraso negativo las pone a destiempo.
const STARS = [
	[8, 14, 0],
	[21, 32, -1.2],
	[37, 9, -2.1],
	[52, 24, -0.6],
	[63, 6, -2.6],
	[78, 18, -1.7],
	[90, 34, -0.9],
	[46, 44, -2.3],
] as const;

const GLINTS = [
	[18, 12, -0.4],
	[29, 30, -1.9],
	[44, 8, -1],
	[58, 22, -2.4],
	[71, 40, -0.2],
	[84, 14, -1.4],
	[9, 48, -2.8],
] as const;

// [izquierda %, abajo %, tamaño px, retraso s, duración s]
const BUBBLES = [
	[6, 10, 10, -1, 7],
	[15, 30, 6, -4, 6],
	[33, 4, 12, -2.5, 8],
	[49, 22, 7, -5, 6.5],
	[66, 8, 9, -3, 7.5],
	[88, 26, 6, -0.5, 6],
] as const;

const sparkles = (list: typeof STARS | typeof GLINTS) =>
	list.map(([left, top, delay]) => (
		<span
			key={`${left}-${top}`}
			className={styles.sparkle}
			style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s` }}
		/>
	));

export function Sky() {
	return (
		<span data-only="2004" className={styles.sky}>
			{sparkles(STARS)}
		</span>
	);
}

export function Water() {
	return (
		<span data-only="2004" className={styles.water}>
			<span className={styles.sunPath} />
			<span className={styles.lampPath} />
			{sparkles(GLINTS)}
			{BUBBLES.map(([left, bottom, size, delay, duration]) => (
				<span
					key={left}
					className={styles.bubble}
					style={{
						left: `${left}%`,
						bottom: `${bottom}%`,
						width: size,
						animationDelay: `${delay}s`,
						animationDuration: `${duration}s`,
					}}
				/>
			))}
		</span>
	);
}
