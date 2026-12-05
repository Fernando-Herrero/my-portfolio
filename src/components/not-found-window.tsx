import { Button, Text } from "@radix-ui/themes";
import Link from "next/link";

import { Window } from "@/components/desktop/window";
import { href, type Lang } from "@/i18n";

export const NOT_FOUND = {
	es: { text: "Esta página no existe.", home: "Ir a la portada" },
	en: { text: "This page doesn’t exist.", home: "Go to the home page" },
};

// La 404 de cada idioma: la de español es la global; la de inglés, `en/404`.
export function NotFoundWindow({ lang }: { lang: Lang }) {
	const text = NOT_FOUND[lang];

	return (
		<main className="grid min-h-dvh place-items-center p-4">
			<Window title="Error 404" titleAs="h1" className="w-full max-w-md">
				<Text as="p" size="4">
					{text.text}
				</Text>
				<Button size={{ initial: "3", sm: "2" }} className="self-start" asChild>
					<Link href={href(lang, "")}>{text.home}</Link>
				</Button>
			</Window>
		</main>
	);
}
