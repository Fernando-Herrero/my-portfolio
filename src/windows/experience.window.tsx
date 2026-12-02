import { Flex, Heading, Text } from "@radix-ui/themes";

import { Window } from "@/components/window";

const JOBS = [
	{
		company: "Minsait (Indra)",
		position: "Desarrollador frontend",
		dates: "Abril de 2026 – actualidad",
		summary: "Plataforma web de difusión de resultados electorales.",
		highlights: [
			"Desarrollo del panel de administración de la plataforma (React, TanStack Router, NestJS y MongoDB), del que soy el principal contribuidor.",
			"Componentes y gráficos compartidos para la web pública de resultados, documentados en Storybook.",
			"Migraciones de índices de MongoDB con tests de integración sobre Testcontainers.",
			"Despliegues en producción durante las jornadas electorales, desde el centro de operaciones.",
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
