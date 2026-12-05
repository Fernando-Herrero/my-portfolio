"use client";

import { useSyncExternalStore } from "react";

export const ERAS = ["1994", "2004", "2026"] as const;
export type Era = (typeof ERAS)[number];

// La época vive en `<html data-era>`: el mar la lee con CSS, sin esperar a React. Al cargar la pone el script de `root.tsx`.
const listeners = new Set<() => void>();

const read = (): Era =>
	ERAS.find((era) => era === document.documentElement.dataset.era) ?? "1994";

export function setEra(era: Era) {
	document.documentElement.dataset.era = era;
	try {
		localStorage.setItem("era", era);
	} catch {}
	for (const listener of listeners) listener();
}

export const useEra = () =>
	useSyncExternalStore(
		(listener) => {
			listeners.add(listener);
			return () => listeners.delete(listener);
		},
		read,
		(): Era => "1994",
	);
