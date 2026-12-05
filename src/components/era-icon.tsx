"use client";

import { useEra } from "@/use-era";

// El icono de la pestaña, el de la época: React lo sube al `<head>` y lo cambia al elegir otra.
export function EraIcon() {
	return (
		<link rel="icon" href={`/icon-${useEra()}.svg`} type="image/svg+xml" />
	);
}
