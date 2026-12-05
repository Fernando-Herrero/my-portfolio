import "@/app/globals.css";

import { Theme } from "@radix-ui/themes";
import { ThemeProvider } from "next-themes";
import type { PropsWithChildren } from "react";

import { EraIcon } from "@/components/era-icon";
import type { Lang } from "@/i18n";

const ERA = `try{document.documentElement.dataset.era=localStorage.getItem("era")||"1994"}catch{}`;

// Cada idioma tiene su layout raíz: así `<html lang>` sale bien ya en el HTML.
export function Root({ lang, children }: PropsWithChildren<{ lang: Lang }>) {
	return (
		// next-themes pone la clase del modo en <html> antes de que React arranque.
		<html lang={lang} suppressHydrationWarning>
			<body>
				{/* La época del fondo, antes de pintar: si no, se vería un momento la de 1994. */}
				<script dangerouslySetInnerHTML={{ __html: ERA }} />
				<EraIcon />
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
