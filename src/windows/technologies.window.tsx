import { DataList } from "@radix-ui/themes";

import { Window } from "@/components/window";

const SKILLS = [
	{
		label: "Frontend",
		details:
			"TypeScript, JavaScript, React, Next.js, TanStack (Router, Query, Form), Tailwind CSS, Storybook",
	},
	{
		label: "Backend",
		details: "Node.js, NestJS, MongoDB, Redis, BullMQ, oRPC, Zod, AWS S3",
	},
	{
		label: "Calidad y entrega",
		details:
			"Vitest, Jest, Testing Library, Testcontainers, Playwright, Turborepo, CI/CD",
	},
];

export function TechnologiesWindow() {
	return (
		<Window title="Tecnologías">
			<DataList.Root orientation={{ initial: "vertical", sm: "horizontal" }}>
				{SKILLS.map(({ label, details }) => (
					<DataList.Item key={label}>
						<DataList.Label>{label}</DataList.Label>
						<DataList.Value>{details}</DataList.Value>
					</DataList.Item>
				))}
			</DataList.Root>
		</Window>
	);
}
