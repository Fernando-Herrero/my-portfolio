import type { Metadata } from "next";

import { Root } from "@/components/root";
import { NOT_FOUND, NotFoundWindow } from "@/components/not-found-window";

export const metadata: Metadata = {
	title: "Error 404 · Fernando Herrero",
	description: NOT_FOUND.es.text,
};

// La de español. Netlify sirve `en/404` para lo que falte bajo /en (`netlify.toml`).
export default function GlobalNotFound() {
	return (
		<Root lang="es">
			<NotFoundWindow lang="es" />
		</Root>
	);
}
