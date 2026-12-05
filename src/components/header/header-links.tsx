import {
	DownloadSimpleIcon,
	EnvelopeSimpleIcon,
	GithubLogoIcon,
	LinkedinLogoIcon,
	ListIcon,
	TranslateIcon,
} from "@phosphor-icons/react";
import { Button, DropdownMenu, Flex, IconButton } from "@radix-ui/themes";
import Link from "next/link";

import { EraItems, EraMenu } from "@/components/header/era-menu";
import { href, type Lang } from "@/i18n";
import { useLang } from "@/use-lang";

const TEXT = {
	es: {
		cv: "/cv-fernando-herrero.pdf",
		contact: "Contacto",
		download: "Descargar",
		menu: "Menú",
	},
	en: {
		cv: "/cv-fernando-herrero-en.pdf",
		contact: "Contact",
		download: "Download",
		menu: "Menu",
	},
};
// El enlace al otro idioma va escrito en ese idioma.
const OTHER = {
	es: { lang: "en", short: "EN", name: "English" },
	en: { lang: "es", short: "ES", name: "Español" },
} as const satisfies Record<Lang, { lang: Lang; short: string; name: string }>;
const LINKEDIN = "https://www.linkedin.com/in/fernando-herrero-nunez/";
const GITHUB = "https://github.com/Fernando-Herrero";

// El dedo acierta en 44 px, aunque el dibujo sea menor.
const TOUCH = "relative before:absolute before:-inset-1.5";

// En ordenador, todo a la vista. En móvil no cabe: va en un menú, por secciones.
export function HeaderLinks({ active }: { active: string }) {
	const lang = useLang();
	const text = TEXT[lang];
	const other = OTHER[lang];
	// A la misma ventana en el otro idioma. Cambia el layout raíz: la página se carga entera.
	const translation = href(other.lang, active);

	return (
		<>
			<Flex gap="4" className="max-sm:hidden">
				<Button variant="outline" color="gray" asChild>
					<a href={text.cv} download>
						<DownloadSimpleIcon aria-hidden />
						{/* Entre 768 y 1024 px la cabecera no cabe en una línea con la palabra entera. */}
						<span>
							<span className="max-md:sr-only">{text.download} </span>CV
						</span>
					</a>
				</Button>
				<IconButton variant="outline" color="gray" asChild>
					<a href={LINKEDIN} aria-label="LinkedIn">
						<LinkedinLogoIcon aria-hidden />
					</a>
				</IconButton>
				<IconButton variant="outline" color="gray" asChild>
					<a href={GITHUB} aria-label="GitHub">
						<GithubLogoIcon aria-hidden />
					</a>
				</IconButton>
				<Button variant="outline" color="gray" asChild>
					<Link
						href={href(lang, "contacto")}
						aria-current={active === "contacto" ? "page" : undefined}
						className="aria-[current]:bg-accent-9 aria-[current]:text-white"
					>
						<EnvelopeSimpleIcon aria-hidden />
						{text.contact}
					</Link>
				</Button>
				<Button variant="outline" color="gray" asChild>
					<a
						href={translation}
						hrefLang={other.lang}
						lang={other.lang}
						aria-label={other.name}
					>
						<TranslateIcon aria-hidden />
						{other.short}
					</a>
				</Button>
				<EraMenu />
			</Flex>

			<DropdownMenu.Root>
				<DropdownMenu.Trigger>
					<IconButton
						variant="outline"
						color="gray"
						aria-label={text.menu}
						// Si no cabe, se llega a Contacto con «Escríbeme», en «Hola».
						className={`${TOUCH} max-[20rem]:hidden sm:hidden`}
					>
						<ListIcon aria-hidden />
					</IconButton>
				</DropdownMenu.Trigger>
				<DropdownMenu.Content
					align="end"
					// Al abrir Contacto el foco ya está en su título: no se devuelve al sobre.
					onCloseAutoFocus={(event) => {
						if (document.activeElement?.closest("main")) event.preventDefault();
					}}
				>
					<DropdownMenu.Item asChild>
						<Link href={href(lang, "contacto")}>
							<EnvelopeSimpleIcon aria-hidden />
							{text.contact}
						</Link>
					</DropdownMenu.Item>
					<DropdownMenu.Separator />
					<DropdownMenu.Item asChild>
						<a href={text.cv} download>
							<DownloadSimpleIcon aria-hidden />
							{text.download} CV
						</a>
					</DropdownMenu.Item>
					<DropdownMenu.Item asChild>
						<a href={LINKEDIN}>
							<LinkedinLogoIcon aria-hidden />
							LinkedIn
						</a>
					</DropdownMenu.Item>
					<DropdownMenu.Item asChild>
						<a href={GITHUB}>
							<GithubLogoIcon aria-hidden />
							GitHub
						</a>
					</DropdownMenu.Item>
					<DropdownMenu.Separator />
					<DropdownMenu.Item asChild>
						<a href={translation} hrefLang={other.lang} lang={other.lang}>
							<TranslateIcon aria-hidden />
							{other.name}
						</a>
					</DropdownMenu.Item>
					<DropdownMenu.Separator />
					<EraItems />
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</>
	);
}
