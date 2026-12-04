import { Button, Flex, Heading, Text } from "@radix-ui/themes";
import Link from "next/link";

import { href } from "@/i18n";
import { useLang } from "@/use-lang";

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

const TEXT = {
	es: {
		lead: "De mis primeros pasos a lo que soy.",
		screenshot: "Captura de",
		web: "Ver web",
		webOf: "Ver web de",
		code: "Ver código",
		codeOf: "Ver código de",
		see: "Ver",
	},
	en: {
		lead: "From my first steps to where I am now.",
		screenshot: "Screenshot of",
		web: "See website",
		webOf: "See website of",
		code: "See code",
		codeOf: "See code of",
		see: "See",
	},
};

const CLONE = {
	es: "Copia de su web, para aprender a maquetar. HTML y CSS.",
	en: "A copy of their website, to learn layout. HTML and CSS.",
};

// Del primero al último.
const PROJECTS = [
	{
		name: "Netflix",
		summary: CLONE,
		image: netflixImage,
		code: "netflix-web-clone",
	},
	{
		name: "Trello",
		summary: CLONE,
		image: trelloImage,
		web: "https://trello-website-clone.netlify.app",
		code: "trello-website",
	},
	{
		name: "Mozilla",
		summary: CLONE,
		image: mozillaImage,
		web: "https://mozilla-website-clon.netlify.app",
		code: "mozilla-mobile-responsive",
	},
	{
		name: "Polymer",
		summary: CLONE,
		image: polymerImage,
		web: "https://polymer-website.netlify.app",
		code: "polymer-website",
	},
	{
		name: "El Tiempo",
		summary: CLONE,
		image: elTiempoImage,
		code: "el-tiempo-web-clone",
	},
	{
		name: "Cook",
		summary: {
			es: "Tienda online hecha con HTML y CSS a partir de un diseño de Figma.",
			en: "Online shop built with HTML and CSS from a Figma design.",
		},
		image: cookImage,
		web: "https://css3-finalproject-websitecook.netlify.app",
		code: "CSS-final-proyect",
	},
	{
		name: { es: "Michelin (en grupo)", en: "Michelin (team project)" },
		summary: {
			es: "Buscador de restaurantes con estrella Michelin, con filtros, reservas y modo oscuro. HTML, CSS y JavaScript.",
			en: "Search for Michelin-starred restaurants, with filters, bookings and dark mode. HTML, CSS and JavaScript.",
		},
		image: michelinImage,
		code: "Michelin-Restaurants",
	},
	{
		name: "Marvel",
		summary: {
			es: "Juego de combate por turnos con personajes sacados de una API. HTML, CSS y JavaScript.",
			en: "Turn-based fighting game with characters taken from an API. HTML, CSS and JavaScript.",
		},
		image: marvelImage,
		code: "marvel-multiverse-game",
	},
	{
		name: "CV online",
		summary: {
			es: "Mi currículum hecho con React: eliges qué datos quieres y te los junta en un resumen.",
			en: "My CV built with React: you choose the details you want and it puts them together in a summary.",
		},
		image: cvImage,
		web: "https://cv-online-react-fh.vercel.app",
		code: "cv-online-react",
	},
	{
		name: { es: "LogPose, primera versión", en: "LogPose, first version" },
		summary: {
			es: "El origen de LogPose, en React y Tailwind CSS: episodios, comunidad y cartas.",
			en: "Where LogPose began, in React and Tailwind CSS: episodes, community and cards.",
		},
		image: oldLogPoseImage,
	},
	{
		name: "Mobile Shop",
		summary: {
			es: "Tienda de móviles con buscador, carrito que se guarda y tests. Next.js y TypeScript.",
			en: "Phone shop with search, a cart that is saved, and tests. Next.js and TypeScript.",
		},
		image: mobileShopImage,
		web: "https://mobile-shop-nine-silk.vercel.app",
		code: "mobile-shop",
	},
	{
		name: "LogPose",
		summary: {
			es: "Mi proyecto más grande: una web para fans de One Piece. Next.js y NestJS.",
			en: "My biggest project: a website for One Piece fans. Next.js and NestJS.",
		},
		image: logPoseImage,
		page: "logpose",
	},
];

export function ProjectsWindow() {
	const lang = useLang();
	const text = TEXT[lang];

	return (
		<>
			<Text as="p">{text.lead}</Text>
			{/* Tantas columnas como quepan: de una en móvil a cuatro en una pantalla grande. */}
			<ol className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-4">
				{PROJECTS.map(({ image, web, code, page, ...project }) => {
					// Solo dos nombres cambian con el idioma.
					const name =
						typeof project.name === "string"
							? project.name
							: project.name[lang];
					return (
						<li
							key={name}
							className={`flex flex-col gap-2 border border-gray-8 p-3 shadow-[4px_4px_0_var(--gray-a5)] ${styles.card}`}
						>
							<div className={styles.screen}>
								<img
									src={image.src}
									width={image.width}
									height={image.height}
									alt={`${text.screenshot} ${name}`}
									loading="lazy"
									className="aspect-2/1 w-full object-cover object-top"
								/>
							</div>
							<Heading as="h3" size="4">
								{name}
							</Heading>
							<Text as="p">{project.summary[lang]}</Text>
							<Flex gap="2" wrap="wrap" mt="auto">
								{web && (
									<Button
										size={{ initial: "3", sm: "2" }}
										variant="outline"
										asChild
									>
										<a href={web} aria-label={`${text.webOf} ${name}`}>
											{text.web}
										</a>
									</Button>
								)}
								{page && (
									<Button
										size={{ initial: "3", sm: "2" }}
										variant="outline"
										asChild
									>
										<Link data-logpose href={href(lang, page)}>
											{text.see} {name}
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
											aria-label={`${text.codeOf} ${name}`}
										>
											{text.code}
										</a>
									</Button>
								)}
							</Flex>
						</li>
					);
				})}
			</ol>
		</>
	);
}
