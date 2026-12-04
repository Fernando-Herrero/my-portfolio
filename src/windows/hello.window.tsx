import { Button, Flex, Text } from "@radix-ui/themes";
import Link from "next/link";

import { href } from "@/i18n";
import { useLang } from "@/use-lang";

const TEXT = {
	es: {
		title: "Soy desarrollador full stack y trabajo como frontend en Minsait.",
		lead: "Cuando no tenía rumbo, encontré la programación.",
		logPose:
			"Dedico mi tiempo a LogPose, mi proyecto más grande, que nace de uno de mis hobbies preferidos: el anime.",
		contact: "Escríbeme",
		see: "Ver LogPose",
	},
	en: {
		title: "I'm a full stack developer, working on the frontend at Minsait.",
		lead: "When I had no direction, I found programming.",
		logPose:
			"I spend my time on LogPose, my biggest project, born from one of my favourite hobbies: anime.",
		contact: "Get in touch",
		see: "See LogPose",
	},
};

export function HelloWindow() {
	const lang = useLang();
	const text = TEXT[lang];

	return (
		<>
			<Text as="p" size={{ initial: "6", sm: "8" }} weight="bold">
				{text.title}
			</Text>
			<Text as="p" size="4">
				{text.lead}
			</Text>
			<Text as="p" color="gray">
				{text.logPose}
			</Text>
			<Flex gap="3" wrap="wrap">
				<Button size={{ initial: "3", sm: "2" }} asChild>
					<Link href={href(lang, "contacto")}>{text.contact}</Link>
				</Button>
				<Button size={{ initial: "3", sm: "2" }} variant="outline" asChild>
					<Link
						// Pone rumbo al faro (`sea-logpose.ts`) y late al llegar (`sea.module.css`).
						data-logpose
						href={href(lang, "logpose")}
					>
						{text.see}
					</Link>
				</Button>
			</Flex>
		</>
	);
}
