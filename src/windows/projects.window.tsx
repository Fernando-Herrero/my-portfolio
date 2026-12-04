import { Button, Flex, Heading, Text } from "@radix-ui/themes";
import Link from "next/link";

import cookImage from "../../media/proyectos/cook.webp";
import cvImage from "../../media/proyectos/cv-online.webp";
import elTiempoImage from "../../media/proyectos/eltiempo.webp";
import logPoseImage from "../../media/proyectos/logpose.webp";
import marvelImage from "../../media/proyectos/marvel-challenge.webp";
import michelinImage from "../../media/proyectos/michelin-restaurant.webp";
import mobileShopImage from "../../media/proyectos/mobile-shop.webp";
import mozillaImage from "../../media/proyectos/mozilla.webp";
import netflixImage from "../../media/proyectos/netflix.webp";
import oldLogPoseImage from "../../media/proyectos/onepiece-logpose.webp";
import polymerImage from "../../media/proyectos/polymer.webp";
import trelloImage from "../../media/proyectos/trello.webp";
import styles from "./projects.module.css";

const GITHUB = "https://github.com/Fernando-Herrero";

// Del primero al último.
const PROJECTS = [
	{
		name: "Netflix",
		summary: "Copia de su web, para aprender a maquetar. HTML y CSS.",
		image: netflixImage,
		code: "netflix-web-clone",
	},
	{
		name: "Trello",
		summary: "Copia de su web, para aprender a maquetar. HTML y CSS.",
		image: trelloImage,
		web: "https://trello-website-clone.netlify.app",
		code: "trello-website",
	},
	{
		name: "Mozilla",
		summary: "Copia de su web, para aprender a maquetar. HTML y CSS.",
		image: mozillaImage,
		web: "https://mozilla-website-clon.netlify.app",
		code: "mozilla-mobile-responsive",
	},
	{
		name: "Polymer",
		summary: "Copia de su web, para aprender a maquetar. HTML y CSS.",
		image: polymerImage,
		web: "https://polymer-website.netlify.app",
		code: "polymer-website",
	},
	{
		name: "El Tiempo",
		summary: "Copia de su web, para aprender a maquetar. HTML y CSS.",
		image: elTiempoImage,
		code: "el-tiempo-web-clone",
	},
	{
		name: "Cook",
		summary:
			"Tienda online hecha con HTML y CSS a partir de un diseño de Figma.",
		image: cookImage,
		web: "https://css3-finalproject-websitecook.netlify.app",
		code: "CSS-final-proyect",
	},
	{
		name: "Michelin (en grupo)",
		summary:
			"Buscador de restaurantes con estrella Michelin, con filtros, reservas y modo oscuro. HTML, CSS y JavaScript.",
		image: michelinImage,
		code: "Michelin-Restaurants",
	},
	{
		name: "Marvel",
		summary:
			"Juego de combate por turnos con personajes sacados de una API. HTML, CSS y JavaScript.",
		image: marvelImage,
		code: "marvel-multiverse-game",
	},
	{
		name: "CV online",
		summary:
			"Mi currículum hecho con React: eliges qué datos quieres y te los junta en un resumen.",
		image: cvImage,
		web: "https://cv-online-react-fh.vercel.app",
		code: "cv-online-react",
	},
	{
		name: "LogPose, primera versión",
		summary:
			"El origen de LogPose, en React y Tailwind CSS: episodios, comunidad y cartas.",
		image: oldLogPoseImage,
	},
	{
		name: "Mobile Shop",
		summary:
			"Tienda de móviles con buscador, carrito que se guarda y tests. Next.js y TypeScript.",
		image: mobileShopImage,
		web: "https://mobile-shop-nine-silk.vercel.app",
		code: "mobile-shop",
	},
	{
		name: "LogPose",
		summary:
			"Mi proyecto más grande: una web para fans de One Piece. Next.js y NestJS.",
		image: logPoseImage,
		page: "/logpose",
	},
];

export function ProjectsWindow() {
	return (
		<>
			<Text as="p">De mis primeros pasos a lo que soy.</Text>
			{/* Tantas columnas como quepan: de una en móvil a cuatro en una pantalla grande. */}
			<ol className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-4">
				{PROJECTS.map(({ name, summary, image, web, code, page }) => (
					<li
						key={name}
						className={`flex flex-col gap-2 border border-gray-8 p-3 shadow-[4px_4px_0_var(--gray-a5)] ${styles.card}`}
					>
						<div className={styles.screen}>
							<img
								src={image.src}
								width={image.width}
								height={image.height}
								alt={`Captura de ${name}`}
								loading="lazy"
								className="aspect-2/1 w-full object-cover object-top"
							/>
						</div>
						<Heading as="h3" size="4">
							{name}
						</Heading>
						<Text as="p">{summary}</Text>
						<Flex gap="2" wrap="wrap" mt="auto">
							{web && (
								<Button
									size={{ initial: "3", sm: "2" }}
									variant="outline"
									asChild
								>
									<a href={web} aria-label={`Ver web de ${name}`}>
										Ver web
									</a>
								</Button>
							)}
							{page && (
								<Button
									size={{ initial: "3", sm: "2" }}
									variant="outline"
									asChild
								>
									<Link data-logpose href={page}>
										Ver {name}
									</Link>
								</Button>
							)}
							{code && (
								<Button
									size={{ initial: "3", sm: "2" }}
									variant="outline"
									asChild
								>
									<a
										href={`${GITHUB}/${code}`}
										aria-label={`Ver código de ${name}`}
									>
										Ver código
									</a>
								</Button>
							)}
						</Flex>
					</li>
				))}
			</ol>
		</>
	);
}
