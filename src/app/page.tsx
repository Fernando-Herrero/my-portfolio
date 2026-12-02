import { Container, Flex, Heading } from "@radix-ui/themes";

import { Boot } from "@/components/boot";
import { ThemeToggle } from "@/components/theme-toggle";
import { AboutWindow } from "@/windows/about.window";
import { ExperienceWindow } from "@/windows/experience.window";
import { HelloWindow } from "@/windows/hello.window";
import { TechnologiesWindow } from "@/windows/technologies.window";

export default function HomePage() {
	return (
		<>
			<Boot />
			<Container size="2" px="4" py="6" asChild>
				<main>
					<Flex direction="column" gap="5">
						<Flex justify="between" align="center" gap="4" asChild>
							<header>
								<Heading as="h1" size="5">
									Fernando Herrero
								</Heading>
								<ThemeToggle />
							</header>
						</Flex>

						<HelloWindow />
						<AboutWindow />
						<ExperienceWindow />
						<TechnologiesWindow />
					</Flex>
				</main>
			</Container>
		</>
	);
}
