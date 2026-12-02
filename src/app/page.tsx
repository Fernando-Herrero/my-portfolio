import { Button, Container, Flex, Heading, Text } from "@radix-ui/themes";

import { ThemeToggle } from "@/components/theme-toggle";
import { Window } from "@/components/window";

export default function HomePage() {
	return (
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

					<Window title="Hola">
						<Text as="p" size={{ initial: "7", sm: "8" }} weight="bold">
							No tenía un rumbo marcado. Lo encontré programando.
						</Text>
						<Text as="p" size="4">
							Soy desarrollador frontend. También trabajo con Node.js, NestJS y
							MongoDB.
						</Text>
						<Text as="p" color="gray">
							Mi proyecto principal, LogPose, lleva el nombre de una brújula que
							no marca el norte, sino el siguiente destino.
						</Text>
						<Flex gap="3" wrap="wrap">
							<Button asChild>
								<a href="mailto:herrerofernando.94@gmail.com">Escríbeme</a>
							</Button>
							<Button variant="outline" asChild>
								<a href="https://onepiece-final-project-web.vercel.app">
									Ver LogPose
								</a>
							</Button>
						</Flex>
					</Window>

					<Window title="Sobre mí">
						<Text as="p">
							Durante mucho tiempo no supe a qué quería dedicarme. Estudié
							deporte, después nutrición, y viví casi cuatro años en Manchester,
							donde coordiné un equipo con gente de distintas culturas. Di
							vueltas hasta que encontré la programación.
						</Text>
						<Text as="p">
							Es mi vocación: lo que hago sin que me cueste trabajar y casi un
							hobby más. LogPose nació así, de una pregunta: ¿y si los fans de
							One Piece pudiéramos comentar juntos cada capítulo? Hice una
							primera versión y después la rehíce con otras tecnologías.
						</Text>
						<Text as="p">
							Hoy trabajo en una plataforma web de resultados electorales. Fuera
							de la pantalla, entreno y juego al fútbol.
						</Text>
					</Window>
				</Flex>
			</main>
		</Container>
	);
}
