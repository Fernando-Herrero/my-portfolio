"use client";

import { FloppyDiskIcon, XIcon } from "@phosphor-icons/react";
import { Flex, Heading, IconButton } from "@radix-ui/themes";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Window } from "@/components/window";
import { WINDOWS } from "@/windows/windows";

export function Desktop() {
	const router = useRouter();
	const active = useParams<{ window?: string[] }>().window?.[0] ?? "";
	// En orden de apertura: la última es la que está delante.
	const [opened, setOpened] = useState([...new Set(["", active])]);
	const [lastActive, setLastActive] = useState(active);

	// Solo al cambiar la dirección: si no, una ventana recién cerrada volvería a abrirse.
	if (lastActive !== active) {
		setLastActive(active);
		setOpened([...opened.filter((slug) => slug !== active), active]);
	}

	const close = (closed: string) => {
		const rest = opened.filter((slug) => slug !== closed);
		setOpened(rest);
		if (closed === active) router.push(`/${rest.at(-1)}`);
	};

	return (
		<Flex direction="column" className="h-dvh">
			<Flex justify="between" align="center" gap="4" p="4" asChild>
				<header>
					<Heading as="h1" size="5" className="flex items-center gap-2">
						<FloppyDiskIcon
							aria-hidden
							size={32}
							weight="duotone"
							className="text-iris-11"
						/>
						Fernando Herrero
					</Heading>
					<ThemeToggle />
				</header>
			</Flex>

			<main className="relative mx-4 min-h-0 flex-1">
				{WINDOWS.map(({ slug, title, place, Content }) => {
					if (!opened.includes(slug)) return null;
					const isActive = slug === active;

					return (
						<Window
							key={slug}
							// En móvil solo se ve la de delante, a todo el ancho.
							className={`absolute inset-x-0 max-h-full sm:top-(--y) sm:right-auto sm:left-(--x) sm:w-160 sm:max-w-full sm:-translate-x-(--x) sm:-translate-y-(--y) ${isActive ? "" : "max-sm:hidden"}`}
							style={{
								// 0 % y 100 % son los bordes: así ninguna se sale de la pantalla.
								"--x": place.x,
								"--y": place.y,
								zIndex: opened.indexOf(slug),
							}}
							isActive={isActive}
							title={
								<Link
									href={`/${slug}`}
									// Detrás, el enlace ocupa toda la ventana: un clic la trae delante.
									className={isActive ? "" : "after:absolute after:inset-0"}
								>
									{title}
								</Link>
							}
							action={
								// «Hola» es la base del escritorio y no se cierra.
								slug && (
									<IconButton
										variant="ghost"
										className="relative z-1 text-white"
										aria-label={`Cerrar ${title}`}
										onClick={() => close(slug)}
									>
										<XIcon aria-hidden />
									</IconButton>
								)
							}
						>
							<Content />
						</Window>
					);
				})}
			</main>

			<Flex justify="center" p="4" asChild>
				<nav aria-label="Ventanas">
					<ul className="flex border border-gray-8 bg-(--window)">
						{WINDOWS.map(({ slug, title, Icon }) => (
							<li key={slug}>
								<Link
									href={`/${slug}`}
									aria-current={slug === active ? "page" : undefined}
									className="flex flex-col items-center gap-1 px-3 py-2 text-xs hover:bg-gray-4 aria-[current]:bg-iris-9 aria-[current]:text-white"
								>
									<Icon aria-hidden size={24} />
									{title}
								</Link>
							</li>
						))}
					</ul>
				</nav>
			</Flex>
		</Flex>
	);
}
