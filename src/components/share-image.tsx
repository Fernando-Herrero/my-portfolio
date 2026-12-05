import { ImageResponse } from "next/og";

import type { Lang } from "@/i18n";

const TEXT = {
	es: {
		role: "Desarrollador full stack",
		lead: "React · Next.js · TypeScript · NestJS",
	},
	en: {
		role: "Full stack developer",
		lead: "React · Next.js · TypeScript · NestJS",
	},
};

// El disquete de Phosphor, el que llevaba la pestaña antes de las épocas.
const FLOPPY =
	"M219.31,72,184,36.69A15.86,15.86,0,0,0,172.69,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V83.31A15.86,15.86,0,0,0,219.31,72ZM208,208H184V152a16,16,0,0,0-16-16H88a16,16,0,0,0-16,16v56H48V48H172.69L208,83.31ZM160,72a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h56A8,8,0,0,1,160,72Z";

// La imagen que sale al compartir el enlace: una ventana de la web sobre el gris claro del escritorio (los puntos no salen: Satori no repite degradados en mosaico).
export function shareImage(lang: Lang) {
	const text = TEXT[lang];

	return new ImageResponse(
		<div
			style={{
				display: "flex",
				width: "100%",
				height: "100%",
				alignItems: "center",
				justifyContent: "center",
				backgroundColor: "#e0e0e0",
			}}
		>
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					width: 960,
					backgroundColor: "#fcfcfc",
					border: "3px solid #bbbbbb",
					boxShadow: "12px 12px 0 rgba(0, 0, 0, 0.15)",
				}}
			>
				<div
					style={{
						display: "flex",
						padding: "16px 32px",
						backgroundColor: "#5b5bd6",
						color: "white",
						fontSize: 28,
					}}
				>
					fernando-herrero.netlify.app
				</div>
				<div
					style={{
						display: "flex",
						flexDirection: "column",
						gap: 24,
						padding: "48px 56px 56px",
						color: "#202020",
					}}
				>
					<div style={{ display: "flex", alignItems: "center", gap: 24 }}>
						<svg width="88" height="88" viewBox="0 0 256 256" fill="#5b5bd6">
							<path d={FLOPPY} />
						</svg>
						<div style={{ fontSize: 72 }}>Fernando Herrero</div>
					</div>
					<div style={{ fontSize: 44, color: "#5b5bd6" }}>{text.role}</div>
					<div style={{ fontSize: 32, color: "#646464" }}>{text.lead}</div>
				</div>
			</div>
		</div>,
		{ width: 1200, height: 630 },
	);
}
