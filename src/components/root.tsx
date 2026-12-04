import "@/app/globals.css";

import { Theme } from "@radix-ui/themes";
import { ThemeProvider } from "next-themes";
import type { PropsWithChildren } from "react";

import type { Lang } from "@/i18n";

// Cada idioma tiene su layout raíz: así `<html lang>` sale bien ya en el HTML.
export function Root({ lang, children }: PropsWithChildren<{ lang: Lang }>) {
	return (
		// next-themes pone la clase del modo en <html> antes de que React arranque.
		<html lang={lang} suppressHydrationWarning>
			<body>
				<ThemeProvider attribute="class">
					<Theme
						accentColor="iris"
						grayColor="gray"
						radius="small"
						hasBackground={false}
						className="desktop"
					>
						{children}
					</Theme>
				</ThemeProvider>
			</body>
		</html>
	);
}
