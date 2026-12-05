"use client";

import { IconContext, type IconWeight, XIcon } from "@phosphor-icons/react";
import { Flex, Heading, IconButton } from "@radix-ui/themes";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { drag, type Place } from "@/components/desktop/drag";
import { HeaderLinks } from "@/components/header/header-links";
import { LanguageOffer } from "@/components/desktop/language-offer";
import { NameButton } from "@/components/header/name-button";
import { Taskbar } from "@/components/desktop/taskbar";
import { ThemeToggle } from "@/components/header/theme-toggle";
import { useTiling } from "@/components/desktop/use-tiling";
import { Window } from "@/components/desktop/window";
import { zoomRects } from "@/components/desktop/zoom-rects";
import { href, slugOf } from "@/i18n";
import { type Era, useEra } from "@/use-era";
import { useLang } from "@/use-lang";
import { WINDOWS } from "@/windows/windows";

// El trazo de los iconos de cada época: gruesos en 1994, de dos tonos en 2004 y finos en 2026.
const WEIGHT: Record<Era, IconWeight> = {
	1994: "bold",
	2004: "duotone",
	2026: "light",
};

export function Desktop() {
	const router = useRouter();
	const lang = useLang();
	const era = useEra();
	const active = slugOf(
		lang,
		useParams<{ window?: string[] }>().window?.[0] ?? "",
	);
	// En orden de apertura: la última es la que está delante.
	const [opened, setOpened] = useState([...new Set(["", active])]);
	const [lastActive, setLastActive] = useState(active);
	const [moved, setMoved] = useState<Record<string, Place>>({});
	const [zoomed, setZoomed] = useState<string>();
	const [dragged, setDragged] = useState<string>();
	const { mainRef, tiles } = useTiling(opened, moved, dragged, () =>
		setZoomed(undefined),
	);

	const raise = (raised: string) =>
		setOpened([...opened.filter((slug) => slug !== raised), raised]);

	// Solo al cambiar la dirección: si no, una ventana recién cerrada volvería a abrirse.
	if (lastActive !== active) {
		setLastActive(active);
		// Solo la que estaba cerrada sale de su icono: traer delante una abierta no anima.
		setZoomed(opened.includes(active) ? undefined : active);
		raise(active);
	}

	const zoomedTile = zoomed && tiles[zoomed];
	// Antes de pintar: la ventana no llega a verse sin el marco. Se repite al encajarla: cambia de sitio.
	useLayoutEffect(() => {
		const link = `a[href="${href(lang, zoomed ?? "")}"]`;
		const icon = document.querySelector(`:is(header, nav) ${link} svg`);
		const section = document
			.querySelector(`main h2 ${link}`)
			?.closest("section");
		if (zoomed && icon && section) return zoomRects(icon, section);
	}, [lang, zoomed, zoomedTile]);

	// Al abrir o cerrar una, el foco pasa a la de delante: el lector anuncia su título y el teclado sigue ahí.
	// Espera a que se pinte: con poco sitio, la de detrás está oculta hasta que pasa delante.
	const refocus = useRef(false);
	const focused = useRef(active);
	useEffect(() => {
		const title = document.querySelector<HTMLElement>(
			`main h2 a[href="${href(lang, active)}"]`,
		);
		if (!title || (focused.current === active && !refocus.current)) return;
		focused.current = active;
		refocus.current = false;
		title.focus();
	}, [lang, opened, active]);

	const close = (closed: string) => {
		const rest = opened.filter((slug) => slug !== closed);
		refocus.current = true;
		setOpened(rest);
		if (closed === active) router.push(href(lang, rest.at(-1) ?? ""));
	};

	return (
		// El valor sustituye al de Phosphor entero: sin `size`, los iconos miden 0.
		<IconContext.Provider value={{ size: "1em", weight: WEIGHT[era] }}>
			<Flex direction="column" className="h-dvh overflow-clip">
				<LanguageOffer active={active} />
				<Flex
					justify="between"
					align="center"
					wrap="wrap"
					gap="4"
					p="4"
					className="short:py-1"
					asChild
				>
					<header>
						<Heading as="h1" size="5">
							<NameButton />
						</Heading>
						<Flex align="center" gap="4">
							<HeaderLinks active={active} />
							<ThemeToggle />
						</Flex>
					</header>
				</Flex>

				<main ref={mainRef} className="relative isolate mx-4 min-h-0 flex-1">
					{WINDOWS.map(({ slug, title, place, isWide, Content }) => {
						if (!opened.includes(slug)) return null;
						const isActive = slug === active;
						const order = opened.indexOf(slug);
						const tile = tiles[slug] && {
							x: `${tiles[slug].x}px`,
							y: `${tiles[slug].y}px`,
						};
						const spot = slug === dragged ? moved[slug] : tile;
						const { x, y } = spot ?? place;

						return (
							<Window
								key={slug}
								// En móvil, a todo el ancho y escalonadas: de las de detrás asoma el título con su X.
								// Si es muy estrecho o está tumbado, solo la de delante: a las demás se llega desde la barra.
								// Al apartarse se desliza. La recién abierta y la que se arrastra, no.
								className={`absolute inset-x-0 top-(--step) max-h-[calc(100%-var(--step))] alone:top-0 alone:max-h-full sm:max-h-full sm:top-(--y) sm:right-auto sm:left-(--x) sm:w-160 sm:max-w-full ${isWide ? "lg:w-308" : "lg:w-154"} ${slug === dragged || slug === zoomed ? "" : "motion-safe:sm:transition-[left,top,translate] motion-safe:sm:duration-300"} ${spot ? "" : "sm:-translate-x-(--x) sm:-translate-y-(--y)"} ${isActive ? "" : "max-sm:h-16 alone:hidden"}`}
								style={{
									// 0 % y 100 % son los bordes: así ninguna se sale de la pantalla.
									"--x": x,
									"--y": y,
									// 44 px, lo que necesita un dedo; con poca altura, menos, para dejar sitio a la de delante.
									"--step": `calc(${order} * min(44px, 9%))`,
									zIndex: order,
								}}
								isActive={isActive}
								onTitlePointerDown={(event) => {
									if (!(event.target instanceof Element)) return;
									// Ni la X ni el botón derecho arrastran.
									if (event.button || event.target.closest("button")) return;
									// Con el dedo las ventanas no se mueven.
									if (event.pointerType === "touch") return;
									raise(slug);
									drag(
										event,
										event.target,
										(place) => {
											setMoved((all) => ({ ...all, [slug]: place }));
											setDragged(slug);
											setZoomed(undefined);
										},
										() => setDragged(undefined),
									);
								}}
								title={
									<Link
										href={href(lang, slug)}
										draggable={false}
										// Detrás, el enlace ocupa toda la ventana: un clic la trae delante.
										className={isActive ? "" : "after:absolute after:inset-0"}
									>
										{title[lang]}
									</Link>
								}
								action={
									// «Hola» es la base del escritorio y no se cierra.
									slug && (
										<IconButton
											variant="ghost"
											// El dedo acierta en 44 px, aunque el dibujo sea menor.
											className="relative z-1 text-white before:absolute before:-inset-1.5"
											aria-label={`${lang === "es" ? "Cerrar" : "Close"} ${title[lang]}`}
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

				<Taskbar active={active} />
			</Flex>
		</IconContext.Provider>
	);
}
