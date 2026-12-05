import type { ReactNode } from "react";

import type { Part } from "../sea";
import art from "./sea-2026-art.module.css";
import sea from "./sea-2026-water.module.css";
import styles from "./sea-2026.module.css";

// El mar de 2026. Lo pinta `sea.tsx` solo cuando se elige esta época.

// La silueta de la nube recorta el cristal esmerilado y dibuja su borde.
const CLOUD =
	"M10 34H94A8 8 0 0 0 94 18H77A11 11 0 0 0 57 10.7A14 14 0 0 0 30 15A10 10 0 0 0 15.3 18H10A8 8 0 0 0 10 34Z";

const TOWER = "M23 19H37L41 48H19Z";

// Cada largo de ola divide 720 px, lo que se desplazan todas en una vuelta: así no se nota el salto.
const WAVES = [
	{ length: 180, height: 2 },
	{ length: 240, height: 4 },
	{ length: 360, height: 7 },
];

// Una ola y lo que queda debajo; la cresta empieza en y = 2 para que no se recorte el trazo.
const swell = (length: number, height: number) =>
	`M0 ${2 + height}Q${length / 4} ${2 - height} ${length / 2} ${2 + height}T${length} ${2 + height}`;

export const ART: Partial<Record<Part, ReactNode>> = {
	disc: <span className={styles.disc} />,
	cloud: (
		<span className={styles.cloud} style={{ clipPath: `path("${CLOUD}")` }}>
			<svg width="104" height="36" viewBox="0 0 104 36">
				<path d={CLOUD} />
			</svg>
		</span>
	),
	// El primero es la estrella fugaz de noche y el segundo las gaviotas de día, como en `sea-sky.module.css`.
	flyer: (
		<>
			<svg className={styles.star} width="48" height="24" viewBox="0 0 48 24">
				<defs>
					<linearGradient
						id="s26-tail"
						gradientUnits="userSpaceOnUse"
						x1="2"
						y1="1"
						x2="44"
						y2="22"
					>
						<stop offset="0" stopColor="#fff" stopOpacity="0" />
						<stop offset="1" stopColor="#fff" />
					</linearGradient>
				</defs>
				<path d="M2 1L44 22" stroke="url(#s26-tail)" strokeWidth="2" />
				<circle cx="44" cy="22" r="2" fill="#fff" />
			</svg>
			<svg className={styles.gulls} width="64" height="16" viewBox="0 0 64 16">
				<path d="M3 9Q8 3 13 8Q18 3 23 9" />
				<path d="M33 7Q37 3 41 6Q45 3 49 7" />
				<path d="M52 12Q55 9 57 11Q60 9 62 12" />
			</svg>
		</>
	),
	light: (
		<>
			<span className={art.beam}>
				<span className={art.motes} />
			</span>
			<span className={art.halo} />
			<svg className={art.tower} width="60" height="56" viewBox="0 0 60 56">
				<defs>
					<clipPath id="s26-tower">
						<path d={TOWER} />
					</clipPath>
					<linearGradient id="s26-round" x2="1">
						<stop offset="0" stopColor="#fff" stopOpacity="0.5" />
						<stop offset="0.45" stopColor="#fff" stopOpacity="0" />
						<stop offset="1" stopColor="#1c1d3a" stopOpacity="0.25" />
					</linearGradient>
				</defs>
				<path className={art.rock} d="M4 56Q6 46 18 46H42Q54 46 56 56Z" />
				<path className={art.wall} d={TOWER} />
				<g className={art.stripe} clipPath="url(#s26-tower)">
					<rect y="25" width="60" height="6" />
					<rect y="37" width="60" height="6" />
				</g>
				<path d={TOWER} fill="url(#s26-round)" />
				<rect className={art.lamp} x="24" y="7" width="12" height="9" rx="3" />
				<rect
					className={art.roof}
					x="19"
					y="16"
					width="22"
					height="3"
					rx="1.5"
				/>
				<path className={art.roof} d="M22 8Q30 -1 38 8Z" />
			</svg>
		</>
	),
	boat: (
		<svg className={art.boat} width="64" height="56" viewBox="0 0 64 56">
			<defs>
				<radialGradient id="s26-shadow">
					<stop offset="0" stopColor="#14143c" stopOpacity="0.45" />
					<stop offset="1" stopColor="#14143c" stopOpacity="0" />
				</radialGradient>
				<linearGradient id="s26-sail" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#fff" />
					<stop offset="1" stopColor="#fff" stopOpacity="0.7" />
				</linearGradient>
			</defs>
			{/* Una sombra larga y suave en vez del reflejo. */}
			<ellipse cx="32" cy="51" rx="31" ry="4" fill="url(#s26-shadow)" />
			<path className={art.sail} d="M28 6Q15 24 7 39H28Z" />
			<path className={art.sail} d="M33 11Q45 25 51 37H33Z" />
			<path className={art.mast} d="M30.5 4V42" />
			<path className={art.flag} d="M31 4L39 6.5L31 9Z" />
			<path className={art.hull} d="M4 41H60Q57 51 47 52H16Q7 51 4 41Z" />
		</svg>
	),
};

// Una malla de manchas de color, una aurora suave y, de noche, estrellas.
export function Sky() {
	return (
		<span data-only="2026" className={styles.sky}>
			<span className={styles.blob} />
			<span className={styles.blob} />
			<span className={styles.blob} />
			<span className={styles.aurora} />
			<span className={styles.aurora} />
			<span className={styles.stars} />
		</span>
	);
}

// El camino de luz del sol o la luna, el reflejo del faro y tres capas de olas.
export function Water() {
	return (
		<span data-only="2026" className={sea.water}>
			<span className={sea.path} />
			<span className={sea.reflection} />
			{WAVES.map(({ length, height }) => (
				<svg key={length} className={sea.wave}>
					<defs>
						<pattern
							id={`s26-wave-${length}`}
							width={length}
							height="4000"
							patternUnits="userSpaceOnUse"
						>
							<path
								className={sea.swell}
								d={`${swell(length, height)}V4000H0Z`}
							/>
							<path className={sea.crest} d={swell(length, height)} />
						</pattern>
					</defs>
					<rect width="100%" height="100%" fill={`url(#s26-wave-${length})`} />
				</svg>
			))}
		</span>
	);
}
