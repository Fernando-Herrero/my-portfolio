import { Flex, Heading, Text } from "@radix-ui/themes";

import { Window } from "@/components/window";

const JOBS = [
	{
		company: "Minsait (Indra)",
		position: "Desarrollador frontend",
		dates: "Abril de 2026 – actualidad",
		summary: "Proyectos electorales de Indra, en frontend y backend.",
		highlights: [
			"Desarrollo full stack en un monorepo con Turborepo, Next.js y NestJS.",
			"Interfaces multi-tenant con React, TypeScript y Tailwind CSS: componentes reutilizables, Storybook y accesibilidad.",
			"Backend con NestJS, oRPC, Zod y MongoDB, con contratos tipados de extremo a extremo.",
			"Integración en tiempo real entre frontend y backend, con TanStack Query, TanStack Form y Radix UI.",
			"Coordinación con diseño, sistemas y backend para acordar contratos y prioridades.",
			"Desarrollo y despliegue de las webs el mismo día de las elecciones, en remoto o desde el centro de operaciones.",
			"Trabajo en equipo Agile, con CI/CD y versiones publicadas con Changesets.",
		],
	},
	{
		company: "Rocket418",
		position: "Desarrollador frontend",
		dates: "Diciembre de 2022 – enero de 2026",
		highlights: [
			"Desarrollo de sitios web para clientes con React, TypeScript y JavaScript, desde el diseño en Figma hasta el despliegue en Vercel y Netlify.",
			"Maquetación responsive y creación de componentes reutilizables con Tailwind CSS.",
			"Formularios con validación mediante React Hook Form y Zod.",
			"Mantenimiento y refactorización de proyectos existentes, con tests en Jest y React Testing Library.",
		],
	},
	{
		company: "Eleven Code",
		position: "Máster en Programación e Inteligencia Artificial",
		dates: "2021 – 2022",
		highlights: [],
	},
];

export function ExperienceWindow() {
	return (
		<Window title="Experiencia">
			<Flex direction="column" gap="5" asChild>
				<ol>
					{JOBS.map(({ company, position, dates, summary, highlights }) => (
						<li key={company}>
							<Heading as="h3" size="4">
								{position} · {company}
							</Heading>
							<Text as="p" size="2" color="gray" mb="2">
								{dates}
							</Text>
							{summary && (
								<Text as="p" mb="2">
									{summary}
								</Text>
							)}
							{highlights.length > 0 && (
								<ul className="list-disc space-y-1 pl-5">
									{highlights.map((highlight) => (
										<li key={highlight}>{highlight}</li>
									))}
								</ul>
							)}
						</li>
					))}
				</ol>
			</Flex>
		</Window>
	);
}
