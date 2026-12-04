import { Flex, Heading, Text } from "@radix-ui/themes";

import { useLang } from "@/use-lang";

const JOBS = {
	es: [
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
				"Interfaces web dinámicas y responsive, diseñadas primero para móvil, con atención a la experiencia de usuario y la accesibilidad.",
				"Sistemas de diseño y componentes reutilizables con React, JavaScript, TypeScript, HTML5, CSS3 y Tailwind CSS.",
				"Colaboración con el equipo de diseño en Figma, para respetar y mejorar la experiencia de usuario.",
				"Refactorización de código heredado para reducir su complejidad.",
				"Mejora del rendimiento y los tiempos de carga en aplicaciones reales.",
				"Integración de APIs REST y manejo de estado con hooks y context.",
				"Validación de formularios con React Hook Form y Zod.",
				"Tests con Jest y React Testing Library.",
				"Despliegue y mantenimiento en producción con Vercel, Netlify y CI/CD.",
			],
		},
		{
			company: "Node.js, Express, PostgreSQL y MongoDB",
			position: "Formación adicional en backend",
			dates: "2026",
			highlights: [],
		},
		{
			company: "Eleven Code",
			position: "Máster en Desarrollo Web e Inteligencia Artificial",
			dates: "2021 – 2022",
			highlights: [],
		},
	],
	en: [
		{
			company: "Minsait (Indra)",
			position: "Frontend developer",
			dates: "April 2026 – present",
			summary: "Indra's election projects, on the frontend and backend.",
			highlights: [
				"Full stack development in a Turborepo monorepo with Next.js and NestJS.",
				"Multi-tenant interfaces with React, TypeScript and Tailwind CSS: reusable components, Storybook and accessibility.",
				"Backend with NestJS, oRPC, Zod and MongoDB, with end-to-end typed contracts.",
				"Real-time integration between frontend and backend, with TanStack Query, TanStack Form and Radix UI.",
				"Coordination with design, systems and backend to agree on contracts and priorities.",
				"Building and deploying the websites on election day itself, remotely or from the operations centre.",
				"Agile teamwork, with CI/CD and versioned releases with Changesets.",
			],
		},
		{
			company: "Rocket418",
			position: "Frontend developer",
			dates: "December 2022 – January 2026",
			highlights: [
				"Dynamic, responsive web interfaces, designed mobile-first, with attention to user experience and accessibility.",
				"Design systems and reusable components with React, JavaScript, TypeScript, HTML5, CSS3 and Tailwind CSS.",
				"Working with the design team in Figma to respect and improve the user experience.",
				"Refactoring legacy code to reduce its complexity.",
				"Improving performance and load times in real applications.",
				"REST API integration and state management with hooks and context.",
				"Form validation with React Hook Form and Zod.",
				"Tests with Jest and React Testing Library.",
				"Deployment and production maintenance with Vercel, Netlify and CI/CD.",
			],
		},
		{
			company: "Node.js, Express, PostgreSQL and MongoDB",
			position: "Additional backend training",
			dates: "2026",
			highlights: [],
		},
		{
			company: "Eleven Code",
			position: "Master's in Web Development and Artificial Intelligence",
			dates: "2021 – 2022",
			highlights: [],
		},
	],
};

export function ExperienceWindow() {
	return (
		<Flex direction="column" gap="5" asChild>
			<ol>
				{JOBS[useLang()].map(
					({ company, position, dates, summary, highlights }) => (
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
					),
				)}
			</ol>
		</Flex>
	);
}
