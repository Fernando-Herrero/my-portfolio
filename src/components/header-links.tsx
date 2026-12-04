import {
	DownloadSimpleIcon,
	EnvelopeSimpleIcon,
	GithubLogoIcon,
	LinkedinLogoIcon,
} from "@phosphor-icons/react";
import { Button, DropdownMenu, Flex, IconButton } from "@radix-ui/themes";
import Link from "next/link";

const CV = "/cv-fernando-herrero.pdf";
const LINKEDIN = "https://www.linkedin.com/in/fernando-herrero-nunez/";
const GITHUB = "https://github.com/Fernando-Herrero";

// El dedo acierta en 44 px, aunque el dibujo sea menor.
const TOUCH = "relative before:absolute before:-inset-1.5";

// En ordenador, todo a la vista. En móvil no cabe: el sobre abre un desplegable.
export function HeaderLinks({ isContact }: { isContact: boolean }) {
	return (
		<>
			<Flex gap="4" className="max-sm:hidden">
				<Button variant="outline" color="gray" asChild>
					<a href={CV} download>
						<DownloadSimpleIcon aria-hidden />
						CV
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
						href="/contacto"
						aria-current={isContact ? "page" : undefined}
						className="aria-[current]:bg-iris-9 aria-[current]:text-white"
					>
						<EnvelopeSimpleIcon aria-hidden />
						Contacto
					</Link>
				</Button>
			</Flex>

			<DropdownMenu.Root>
				<DropdownMenu.Trigger>
					<IconButton
						variant="outline"
						color="gray"
						aria-label="Contacto y enlaces"
						// Si no cabe, se llega a Contacto con «Escríbeme», en «Hola».
						className={`${TOUCH} max-[20rem]:hidden sm:hidden`}
					>
						<EnvelopeSimpleIcon aria-hidden />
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
						<Link href="/contacto">
							<EnvelopeSimpleIcon aria-hidden />
							Contacto
						</Link>
					</DropdownMenu.Item>
					<DropdownMenu.Item asChild>
						<a href={CV} download>
							<DownloadSimpleIcon aria-hidden />
							Descargar CV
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
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</>
	);
}
