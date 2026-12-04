"use client";

import type { ComponentProps } from "react";

import { playModem } from "./boot-sound";

// El navegador solo deja sonar dentro de un clic: por eso el sonido vive en este botón.
export function PowerButton(props: ComponentProps<"button">) {
	return (
		<button
			type="button"
			{...props}
			onClick={({ currentTarget }) =>
				currentTarget
					.closest("dialog")
					// Dura hasta el destello; al saltar o cerrar se corta en seco.
					?.addEventListener("close", playModem(5.2), { once: true })
			}
		/>
	);
}
