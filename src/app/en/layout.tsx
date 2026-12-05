import type { Metadata } from "next";
import type { PropsWithChildren } from "react";

import { Root } from "@/components/root";

export const metadata: Metadata = {
	// Las direcciones de la imagen al compartir tienen que ser completas.
	metadataBase: new URL("https://fernando-herrero.netlify.app"),
	title: "Fernando Herrero · Full stack developer",
	description:
		"Portfolio of Fernando Herrero, full stack developer. React, Next.js, TypeScript and NestJS.",
};

// Lo mismo que `(es)/layout.tsx`, con su propio `<html lang>`.
export default function EnglishLayout({ children }: PropsWithChildren) {
	return <Root lang="en">{children}</Root>;
}
