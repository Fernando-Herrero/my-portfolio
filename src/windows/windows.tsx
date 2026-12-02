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
	{ slug: "", title: "Hola", Icon: HandWavingIcon, Content: HelloWindow },
	{ slug: "sobre-mi", title: "Sobre mí", Icon: UserIcon, Content: AboutWindow },
	{
		slug: "experiencia",
		title: "Experiencia",
		Icon: BriefcaseIcon,
		Content: ExperienceWindow,
	},
	{
		slug: "tecnologias",
		title: "Tecnologías",
		Icon: CodeIcon,
		Content: TechnologiesWindow,
	},
];
