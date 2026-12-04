import { VT323 } from "next/font/google";

import type { Lang } from "@/i18n";

import styles from "./boot.module.css";
import { PowerButton } from "./boot-power";

const pixelFont = VT323({ weight: "400", subsets: ["latin"] });

const TEXT = {
	es: {
		name: "Arranque",
		checks: ["React, TypeScript, Next.js: correcto", "LogPose: cargado"],
		power: "Encender",
		muted: "Entrar sin sonido",
		skip: "Saltar",
	},
	en: {
		name: "Startup",
		checks: ["React, TypeScript, Next.js: OK", "LogPose: loaded"],
		power: "Power on",
		muted: "Enter without sound",
		skip: "Skip",
	},
};

// De 1994 a 2026, uno por línea.
const YEARS = Array.from({ length: 33 }, (_, i) => 1994 + i).join("\n");

// Se ejecuta mientras carga el HTML: así la portada no se ve un instante antes.
// `/?arranque` lo repite aunque no sea la primera visita.
const OPEN_ON_FIRST_VISIT = `{
	const dialog = document.currentScript.previousElementSibling;
	const isFirstVisit = !localStorage.getItem("booted");
	const reducesMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

	if (location.search === "?arranque" || (isFirstVisit && !reducesMotion)) {
		localStorage.setItem("booted", "true");
		dialog.showModal();

		const turnOn = () => {
			dialog.dataset.on = "";
			for (const button of dialog.querySelectorAll("[type=button]"))
				button.disabled = true;
			// Solo queda «Saltar»: el foco no se pierde con los botones apagados.
			dialog.querySelector("button:enabled").focus();
		};
		dialog.addEventListener("click", ({ target }) => {
			if (target.closest("[type=button]")) turnOn();
		});
		// Con la animación y no con un temporizador: si la pestaña está oculta, actúa al volver.
		// La primera es la espera con el ordenador apagado; la segunda, la carga.
		dialog.addEventListener("animationend", ({ target }) => {
			if (target !== dialog) return;
			if ("on" in dialog.dataset) dialog.close();
			else turnOn();
		});
	}
}`;

export function Boot({ lang }: { lang: Lang }) {
	const text = TEXT[lang];

	return (
		<>
			<dialog
				aria-label={text.name}
				className={`${pixelFont.className} ${styles.boot} h-dvh max-h-none w-screen max-w-none overflow-hidden text-white backdrop:bg-transparent`}
				// El script añade `open` antes de que React arranque.
				suppressHydrationWarning
			>
				<form
					method="dialog"
					className="flex h-full flex-col items-center justify-center gap-4 p-4"
				>
					<div className={styles.computer}>
						<div className={styles.monitor}>
							<div className={styles.screen}>
								{text.checks.map((check) => (
									<p key={check}>&gt; {check}</p>
								))}
								<p aria-hidden className={styles.year}>
									<span>{YEARS}</span>
								</p>
								<div aria-hidden className={styles.bar} />
							</div>
						</div>
						<div className={styles.case}>
							<PowerButton className={styles.power}>{text.power}</PowerButton>
						</div>
					</div>
					{/* `relative`: por encima del ordenador cuando se acerca. */}
					<div className="relative flex gap-6 text-2xl">
						<button
							type="button"
							className="min-h-11 underline disabled:hidden"
						>
							{text.muted}
						</button>
						<button className="min-h-11 underline">{text.skip}</button>
					</div>
				</form>
			</dialog>
			<script dangerouslySetInnerHTML={{ __html: OPEN_ON_FIRST_VISIT }} />
		</>
	);
}
