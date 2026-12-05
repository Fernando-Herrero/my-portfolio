import type { Metadata } from "next";
import type { PropsWithChildren } from "react";

import { Boot } from "@/components/boot/boot";
import { Desktop } from "@/components/desktop/desktop";
import { Root } from "@/components/root";
import { Sea } from "@/components/sea/sea";

export const metadata: Metadata = {
	// Las direcciones de la imagen al compartir tienen que ser completas.
	metadataBase: new URL("https://fernando-herrero.netlify.app"),
	title: "Fernando Herrero · Full stack developer",
	description:
		"Portfolio of Fernando Herrero, full stack developer. React, Next.js, TypeScript and NestJS.",
};

// Lo mismo que `(es)/(desktop)/layout.tsx`, con su propio `<html lang>`.
export default function EnglishLayout({ children }: PropsWithChildren) {
	return (
		<Root lang="en">
			<Boot lang="en" />
			<Desktop />
			{children}
			<Sea />
		</Root>
	);
}
