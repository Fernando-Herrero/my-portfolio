"use client";

import { EnvelopeSimpleIcon, XIcon } from "@phosphor-icons/react";
import { Button, Flex, Heading, IconButton } from "@radix-ui/themes";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { type PointerEvent, useLayoutEffect, useState } from "react";

import { NameButton } from "@/components/name-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { useTiling } from "@/components/use-tiling";
import { Window } from "@/components/window";
import { zoomRects } from "@/components/zoom-rects";
import { WINDOWS } from "@/windows/windows";

type Place = (typeof WINDOWS)[number]["place"];

function drag(
	down: PointerEvent<HTMLElement>,
	target: Element,
	onMove: (place: Place) => void,
	onDrop: () => void,
) {
	const bar = down.currentTarget;
	const box = bar.closest("section")?.getBoundingClientRect();
	const area = bar.closest("main")?.getBoundingClientRect();
	if (!box || !area) return;

	const gripX = down.clientX - box.left;
	const gripY = down.clientY - box.top;

	const move = ({ clientX, clientY }: MouseEvent) => {
		// El punto agarrado no sale del escritorio: siempre se puede volver a coger.
		const pointerX = Math.min(Math.max(clientX, area.left), area.right);
		const pointerY = Math.min(clientY, area.bottom);
		const x = pointerX - gripX - area.left;
		const y = Math.max(pointerY - gripY - area.top, 0);

		// En porcentaje: se recoloca sola si cambia el tamaño de la pantalla.
		onMove({
			x: `${(x / area.width) * 100}%`,
			y: `${(y / area.height) * 100}%`,
		});
	};

	// Al soltar, el clic llega a lo que se pulsó aunque el ratón esté en otro sitio.
	target.setPointerCapture(down.pointerId);
	bar.addEventListener("pointermove", move);
	bar.addEventListener(
		"lostpointercapture",
		() => {
			bar.removeEventListener("pointermove", move);
			onDrop();
		},
		{ once: true },
	);
}

export function Desktop() {
	const router = useRouter();
	const active = useParams<{ window?: string[] }>().window?.[0] ?? "";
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
		const link = `a[href="/${zoomed}"]`;
		const icon = document.querySelector(`:is(header, nav) ${link} svg`);
		const section = document
			.querySelector(`main h2 ${link}`)
			?.closest("section");
		if (zoomed && icon && section) return zoomRects(icon, section);
	}, [zoomed, zoomedTile]);

	const close = (closed: string) => {
		const rest = opened.filter((slug) => slug !== closed);
		setOpened(rest);
		if (closed === active) router.push(`/${rest.at(-1)}`);
	};

	return (
		<Flex direction="column" className="h-dvh overflow-clip">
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
						<Button variant="outline" color="gray" asChild>
							<Link
								href="/contacto"
								aria-current={active === "contacto" ? "page" : undefined}
								// El dedo acierta en 44 px, aunque el dibujo sea menor.
								// Si no cabe, se llega con «Escríbeme», en «Hola».
								className="relative narrow:hidden before:absolute before:-inset-1.5 aria-[current]:bg-iris-9 aria-[current]:text-white"
							>
								<EnvelopeSimpleIcon aria-hidden />
								<span className="max-sm:sr-only">Contacto</span>
							</Link>
						</Button>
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
									href={`/${slug}`}
									draggable={false}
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
										// El dedo acierta en 44 px, aunque el dibujo sea menor.
										className="relative z-1 text-white before:absolute before:-inset-1.5"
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

			<Flex justify="center" p="4" className="short:py-1" asChild>
				<nav aria-label="Ventanas" className="relative">
					<ul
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
											href={`/${slug}`}
											aria-current={slug === active ? "page" : undefined}
											className="flex flex-col items-center gap-1 px-3 py-2 max-sm:py-2.5 short:flex-row text-xs whitespace-nowrap hover:bg-gray-4 aria-[current]:bg-iris-9 aria-[current]:text-white"
										>
											<Icon aria-hidden size={24} />
											<span className="max-sm:sr-only">{label ?? title}</span>
										</Link>
									</li>
								),
						)}
					</ul>
				</nav>
			</Flex>
		</Flex>
	);
}
