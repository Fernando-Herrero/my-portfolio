import "./globals.css";

import { Theme } from "@radix-ui/themes";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import type { PropsWithChildren } from "react";

export const metadata: Metadata = {
	title: "Fernando Herrero · Desarrollador full stack",
	description:
		"Portfolio de Fernando Herrero, desarrollador full stack. React, Next.js, TypeScript y NestJS.",
};

export default function RootLayout({ children }: PropsWithChildren) {
	return (
		// next-themes pone la clase del modo en <html> antes de que React arranque.
		<html lang="es" suppressHydrationWarning>
			<body>
				<ThemeProvider attribute="class">
					<Theme
						accentColor="iris"
						grayColor="gray"
						radius="small"
						hasBackground={false}
						className="desktop min-h-screen"
					>
						{children}
					</Theme>
				</ThemeProvider>
			</body>
		</html>
	);
}
