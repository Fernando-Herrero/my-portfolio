import { XIcon } from "@phosphor-icons/react";
import { Flex, IconButton, Link } from "@radix-ui/themes";
import { useState, useSyncExternalStore } from "react";

import { href } from "@/i18n";
import { useLang } from "@/use-lang";

// Escrito en el idioma que se ofrece: lo lee quien no entiende el de la página.
const OFFER = {
	es: { lang: "en", text: "View in English", close: "Close" },
	en: { lang: "es", text: "Ver en español", close: "Cerrar" },
} as const;

const CLOSED = "language-offer-closed";

const wasClosed = () => {
	try {
		return localStorage.getItem(CLOSED) !== null;
	} catch {
		return true;
	}
};

// Ofrece el otro idioma si el del navegador no es el de la página; nunca cambia solo.
export function LanguageOffer({ active }: { active: string }) {
	const lang = useLang();
	const offer = OFFER[lang];
	const [isClosed, setIsClosed] = useState(false);
	// En el servidor no hay navegador: se decide al arrancar en el cliente.
	const isWanted = useSyncExternalStore(
		() => () => {},
		() =>
			navigator.language.startsWith("es") !== (lang === "es") && !wasClosed(),
		() => false,
	);

	if (!isWanted || isClosed) return null;

	const close = () => {
		setIsClosed(true);
		try {
			localStorage.setItem(CLOSED, "");
		} catch {}
	};

	return (
		<Flex
			justify="center"
			align="center"
			gap="3"
			px="4"
			className="bg-accent-3"
			asChild
		>
			<aside lang={offer.lang} aria-label={offer.text}>
				<Link href={href(offer.lang, active)} hrefLang={offer.lang}>
					{offer.text}
				</Link>
				<IconButton
					variant="ghost"
					color="gray"
					// El dedo acierta en 44 px, aunque el dibujo sea menor.
					className="relative my-1 before:absolute before:-inset-1.5"
					aria-label={offer.close}
					onClick={close}
				>
					<XIcon aria-hidden />
				</IconButton>
			</aside>
		</Flex>
	);
}
