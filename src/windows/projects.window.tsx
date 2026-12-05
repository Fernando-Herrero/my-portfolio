import { GithubLogoIcon } from "@phosphor-icons/react/dist/ssr";
import {
	Badge,
	Button,
	Flex,
	Heading,
	IconButton,
	Text,
} from "@radix-ui/themes";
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
		lead: "De lo que hago ahora a mis primeros pasos.",
		logPose:
			"Mi proyecto más grande: una red social para seguir One Piece episodio a episodio y compartirlo con otros fans.",
		screenshot: "Captura de",
		codeOf: "Ver código de",
		newWindow: "(abre otra ventana)",
		see: "Ver",
	},
	en: {
		lead: "From what I'm building now back to my first steps.",
		logPose:
			"My biggest project: a social network to follow One Piece episode by episode and share it with other fans.",
		screenshot: "Screenshot of",
		codeOf: "View code for",
		newWindow: "(opens a new window)",
		see: "See",
	},
};

const CLONE = {
	es: "Copia de su web, para aprender a maquetar. HTML y CSS.",
	en: "A copy of their website, to learn layout. HTML and CSS.",
};

const STACK = ["Next.js", "TypeScript", "NestJS", "MongoDB", "oRPC"];

// Del último al primero.
const PROJECTS = [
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
		name: { es: "LogPose, primera versión", en: "LogPose, first version" },
		summary: {
			es: "El origen de LogPose, en React y Tailwind CSS: episodios, comunidad y cartas.",
			en: "Where LogPose began, in React and Tailwind CSS: episodes, community and cards.",
		},
		image: oldLogPoseImage,
		web: "https://one-piece-logpose.vercel.app",
		code: "one-piece-logpose",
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
		name: "Marvel",
		summary: {
			es: "Juego de combate por turnos con personajes sacados de una API. HTML, CSS y JavaScript.",
			en: "Turn-based fighting game with characters taken from an API. HTML, CSS and JavaScript.",
		},
		image: marvelImage,
		code: "marvel-multiverse-game",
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
		name: "El Tiempo",
		summary: CLONE,
		image: elTiempoImage,
		code: "el-tiempo-web-clone",
	},
	{
		name: "Polymer",
		summary: CLONE,
		image: polymerImage,
		web: "https://polymer-website.netlify.app",
		code: "polymer-website",
	},
	{
		name: "Mozilla",
		summary: CLONE,
		image: mozillaImage,
		web: "https://mozilla-website-clon.netlify.app",
		code: "mozilla-mobile-responsive",
	},
	{
		name: "Trello",
		summary: CLONE,
		image: trelloImage,
		web: "https://trello-website-clone.netlify.app",
		code: "trello-website",
	},
	{
		name: "Netflix",
		summary: CLONE,
		image: netflixImage,
		code: "netflix-web-clone",
	},
];

const FRAME = `p-3 ${styles.card}`;

export function ProjectsWindow() {
	const lang = useLang();
	const text = TEXT[lang];

	return (
		<>
			<Text as="p">{text.lead}</Text>
			{/* Captura y texto lado a lado si caben; si no, uno encima del otro. */}
			<div
				className={`grid grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))] items-center gap-4 ${FRAME}`}
			>
				<div className={styles.screen}>
					<img
						src={logPoseImage.src}
						width={logPoseImage.width}
						height={logPoseImage.height}
						alt={`${text.screenshot} LogPose`}
						className="aspect-2/1 w-full object-cover object-top"
					/>
				</div>
				<Flex direction="column" gap="3" align="start">
					<Heading as="h3" size="6">
						LogPose
					</Heading>
					<Text as="p">{text.logPose}</Text>
					<Flex asChild gap="2" wrap="wrap">
						<ul>
							{STACK.map((tech) => (
								<li key={tech}>
									<Badge>{tech}</Badge>
								</li>
							))}
						</ul>
					</Flex>
					<Button size={{ initial: "3", sm: "2" }} asChild>
						<Link data-logpose href={href(lang, "logpose")}>
							{text.see} LogPose
						</Link>
					</Button>
				</Flex>
			</div>
			{/* Tantas columnas como quepan: de una en móvil a cuatro en una pantalla grande. */}
			<ol className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-4">
				{PROJECTS.map(({ image, web, code, ...project }) => {
					// Solo dos nombres cambian con el idioma.
					const name =
						typeof project.name === "string"
							? project.name
							: project.name[lang];
					return (
						<li key={name} className={`flex flex-col gap-2 ${FRAME}`}>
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
							<Flex justify="between" align="center" gap="2">
								<Heading as="h3" size="4">
									{/* El enlace cubre toda la tarjeta: a la web y, si no hay, al código. */}
									<a
										href={web ?? `${GITHUB}/${code}`}
										target="_blank"
										rel="noopener"
										className="after:absolute after:inset-0"
									>
										{name}
										<span className="sr-only"> {text.newWindow}</span>
									</a>
								</Heading>
								<IconButton variant="ghost" color="gray" asChild>
									<a
										href={`${GITHUB}/${code}`}
										target="_blank"
										rel="noopener"
										aria-label={`${text.codeOf} ${name} ${text.newWindow}`}
										className="relative"
									>
										<GithubLogoIcon aria-hidden size={20} />
									</a>
								</IconButton>
							</Flex>
							<Text as="p">{project.summary[lang]}</Text>
						</li>
					);
				})}
			</ol>
		</>
	);
}
