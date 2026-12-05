import { IconContext } from "@phosphor-icons/react";
import { Flex } from "@radix-ui/themes";
import Link from "next/link";
import { useContext } from "react";

import { href } from "@/i18n";
import { useLang } from "@/use-lang";
import { WINDOWS } from "@/windows/windows";

export function Taskbar({ active }: { active: string }) {
	const lang = useLang();
	// Los iconos de `windows.tsx` son los de servidor, que no leen el grosor de la época: se lo pasamos.
	const { weight } = useContext(IconContext);

	return (
		<Flex justify="center" p="4" className="short:py-1" asChild>
			<nav
				aria-label={lang === "es" ? "Ventanas" : "Windows"}
				className="relative"
			>
				<ul
					data-tray
					// Con la letra grande pasa a otra fila en vez de salirse.
					className="flex flex-wrap justify-center border border-gray-8 bg-(--window)"
				>
					{WINDOWS.map(
						({ slug, title, label, Icon }, index) =>
							Icon && (
								<li
									key={slug}
									// Tras el arranque salen uno a uno (los oculta `boot.module.css`).
									className="transition-opacity duration-0"
									style={{ transitionDelay: `${index * 60}ms` }}
								>
									<Link
										href={href(lang, slug)}
										aria-current={slug === active ? "page" : undefined}
										className="flex flex-col items-center gap-1 px-3 py-2 max-sm:py-2.5 short:flex-row text-xs whitespace-nowrap hover:bg-gray-4 aria-[current]:bg-accent-9 aria-[current]:text-white"
									>
										<Icon aria-hidden size={24} weight={weight} />
										<span className="max-sm:sr-only">
											{(label ?? title)[lang]}
										</span>
									</Link>
								</li>
							),
					)}
				</ul>
			</nav>
		</Flex>
	);
}
