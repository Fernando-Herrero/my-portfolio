import {
	BriefcaseIcon,
	CodeIcon,
	HandWavingIcon,
	UserIcon,
} from "@phosphor-icons/react/dist/ssr";

import { AboutWindow } from "./about.window";
import { ExperienceWindow } from "./experience.window";
import { HelloWindow } from "./hello.window";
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
];
