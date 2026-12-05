import type { Metadata } from "next";
import type { PropsWithChildren } from "react";

import { Root } from "@/components/root";

export const metadata: Metadata = {
	// Las direcciones de la imagen al compartir tienen que ser completas.
	metadataBase: new URL("https://fernando-herrero.netlify.app"),
	title: "Fernando Herrero · Desarrollador full stack",
	description:
		"Portfolio de Fernando Herrero, desarrollador full stack. React, Next.js, TypeScript y NestJS.",
};

export default function SpanishLayout({ children }: PropsWithChildren) {
	return <Root lang="es">{children}</Root>;
}
