import { DatabaseIcon, GitBranchIcon } from "@phosphor-icons/react/dist/ssr";
import { Heading } from "@radix-ui/themes";

import { useLang } from "@/use-lang";

import bullmq from "../../media/logos/bullmq.png";
import javascript from "../../media/logos/javascript.svg";
import jest from "../../media/logos/jest.svg";
import mongodb from "../../media/logos/mongodb.svg";
import nestjs from "../../media/logos/nestjs.svg";
import nextjs from "../../media/logos/nextdotjs.svg";
import nodejs from "../../media/logos/nodedotjs.svg";
import orpc from "../../media/logos/orpc.svg";
import playwright from "../../media/logos/playwright.svg";
import react from "../../media/logos/react.svg";
import redis from "../../media/logos/redis.svg";
import storybook from "../../media/logos/storybook.svg";
import tailwind from "../../media/logos/tailwindcss.svg";
import tanstack from "../../media/logos/tanstack.svg";
import testcontainers from "../../media/logos/testcontainers.svg";
import testingLibrary from "../../media/logos/testinglibrary.svg";
import turborepo from "../../media/logos/turborepo.svg";
import typescript from "../../media/logos/typescript.svg";
import vitest from "../../media/logos/vitest.svg";
import zod from "../../media/logos/zod.svg";
import styles from "./technologies.module.css";

const GROUPS = [
	{
		label: { es: "Frontend", en: "Frontend" },
		skills: [
			{ name: "TypeScript", logo: typescript },
			{ name: "JavaScript", logo: javascript },
			{ name: "React", logo: react },
			{ name: "Next.js", logo: nextjs },
			{ name: "TanStack", logo: tanstack },
			{ name: "Tailwind CSS", logo: tailwind },
			{ name: "Storybook", logo: storybook },
		],
	},
	{
		label: { es: "Backend", en: "Backend" },
		skills: [
			{ name: "Node.js", logo: nodejs },
			{ name: "NestJS", logo: nestjs },
			{ name: "MongoDB", logo: mongodb },
			{ name: "Redis", logo: redis },
			{ name: "BullMQ", logo: bullmq },
			{ name: "oRPC", logo: orpc },
			{ name: "Zod", logo: zod },
			{ name: "AWS S3", Icon: DatabaseIcon },
		],
	},
	{
		label: { es: "Calidad y entrega", en: "Quality and delivery" },
		skills: [
			{ name: "Vitest", logo: vitest },
			{ name: "Jest", logo: jest },
			{ name: "Testing Library", logo: testingLibrary },
			{ name: "Testcontainers", logo: testcontainers },
			{ name: "Playwright", logo: playwright },
			{ name: "Turborepo", logo: turborepo },
			{ name: "CI/CD", Icon: GitBranchIcon },
		],
	},
];

export function TechnologiesWindow() {
	const lang = useLang();

	return GROUPS.map(({ label, skills }) => (
		<div key={label.es}>
			<Heading as="h3" size="4" mb="2">
				{label[lang]}
			</Heading>
			{/* Tantas teclas por fila como quepan. */}
			<ul className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2">
				{skills.map(({ name, logo, Icon }) => (
					<li key={name} className={styles.key}>
						<div className={styles.cap}>
							{Icon ? (
								<Icon aria-hidden size={24} />
							) : (
								<span
									aria-hidden
									className="size-6 bg-current"
									// Como máscara, el logo toma el color del texto.
									style={{
										mask: `url("${logo.src}") center / contain no-repeat`,
									}}
								/>
							)}
							{name}
						</div>
					</li>
				))}
			</ul>
		</div>
	));
}
