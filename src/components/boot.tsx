import { VT323 } from "next/font/google";

import styles from "./boot.module.css";

const pixelFont = VT323({ weight: "400", subsets: ["latin"] });

// Se ejecuta mientras carga el HTML: así la portada no se ve un instante antes.
// `/?arranque` lo repite aunque no sea la primera visita.
const OPEN_ON_FIRST_VISIT = `{
	const dialog = document.currentScript.previousElementSibling;
	const isFirstVisit = !localStorage.getItem("booted");
	const reducesMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

	if (location.search === "?arranque" || (isFirstVisit && !reducesMotion)) {
		localStorage.setItem("booted", "true");
		dialog.showModal();
		// Con la animación y no con un temporizador: si la pestaña está oculta, espera.
		dialog.addEventListener("animationend", ({ target }) => {
			if (target === dialog) dialog.close();
		});
	}
}`;

export function Boot() {
	return (
		<>
			<dialog
				aria-label="Arranque"
				className={`${pixelFont.className} ${styles.boot} fixed inset-0 h-dvh max-h-none w-screen max-w-none bg-black p-6 text-2xl text-white sm:p-12`}
				// El script añade `open` antes de que React arranque.
				suppressHydrationWarning
			>
				<form method="dialog" className="flex h-full flex-col gap-2">
					<p className={styles.line}>
						&gt; React, TypeScript, Next.js: correcto
					</p>
					<p className={styles.line}>&gt; LogPose: cargado</p>
					<p aria-hidden className={`${styles.year} text-8xl`} />
					<button
						className={`${styles.line} self-start before:absolute before:inset-0`}
					>
						&gt; Pulsa para empezar
					</button>
					<button className="relative mt-auto self-end underline">
						Saltar
					</button>
				</form>
			</dialog>
			<script dangerouslySetInnerHTML={{ __html: OPEN_ON_FIRST_VISIT }} />
		</>
	);
}
