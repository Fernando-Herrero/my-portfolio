import { Button, Flex, Text } from "@radix-ui/themes";

import { Window } from "@/components/window";

export function HelloWindow() {
	return (
		<Window title="Hola">
			<Text as="p" size={{ initial: "7", sm: "8" }} weight="bold">
				Cuando no tenía rumbo, encontré la programación.
			</Text>
			<Text as="p" size="4">
				Soy desarrollador full stack y trabajo como frontend en Minsait.
			</Text>
			<Text as="p" color="gray">
				Dedico mi tiempo a LogPose, mi proyecto más grande, que nace de uno de
				mis hobbies preferidos: el anime.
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
	);
}
