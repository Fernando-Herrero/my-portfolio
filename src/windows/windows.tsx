import {
	BriefcaseIcon,
	ClockCounterClockwiseIcon,
	CodeIcon,
	CompassIcon,
	HandWavingIcon,
	UserIcon,
} from "@phosphor-icons/react/dist/ssr";

import { AboutWindow } from "./about.window";
import { ContactWindow } from "./contact.window";
import { ExperienceWindow } from "./experience.window";
import { HelloWindow } from "./hello.window";
import { LogPoseWindow } from "./logpose.window";
import { ProjectsWindow } from "./projects.window";
import { TechnologiesWindow } from "./technologies.window";

export const WINDOWS = [
	{
		slug: "",
		title: "¡Bienvenido a mi portfolio!",
		// En la barra no cabe el título entero.
		label: "Hola",
		place: { x: "50%", y: "50%" },
		Icon: HandWavingIcon,
		Content: HelloWindow,
	},
	{
		slug: "logpose",
		title: "LogPose",
		place: { x: "100%", y: "100%" },
		Icon: CompassIcon,
		Content: LogPoseWindow,
	},
	{
		slug: "proyectos",
		title: "Proyectos",
		place: { x: "50%", y: "0%" },
		// Su cuadrícula necesita más ancho que el resto.
		isWide: true,
		Icon: ClockCounterClockwiseIcon,
		Content: ProjectsWindow,
	},
	{
		slug: "sobre-mi",
		title: "Sobre mí",
		place: { x: "0%", y: "0%" },
		Icon: UserIcon,
		Content: AboutWindow,
	},
	{
		slug: "experiencia",
		title: "Experiencia",
		place: { x: "100%", y: "0%" },
		Icon: BriefcaseIcon,
		Content: ExperienceWindow,
	},
	{
		slug: "tecnologias",
		title: "Tecnologías",
		place: { x: "0%", y: "100%" },
		Icon: CodeIcon,
		Content: TechnologiesWindow,
	},
	{
		slug: "contacto",
		title: "Contacto",
		place: { x: "50%", y: "50%" },
		// Sin icono: no sale en la barra, se abre desde la cabecera.
		Content: ContactWindow,
	},
];
