import { Button, Flex, Text } from "@radix-ui/themes";

// El mar del fondo (`sea-logpose.ts`) también lleva aquí.
export const LOGPOSE_URL = "https://onepiece-final-project-web.vercel.app";

export function HelloWindow() {
	return (
		<>
			<Text as="p" size={{ initial: "6", sm: "8" }} weight="bold">
				Soy desarrollador full stack y trabajo como frontend en Minsait.
			</Text>
			<Text as="p" size="4">
				Cuando no tenía rumbo, encontré la programación.
			</Text>
			<Text as="p" color="gray">
				Dedico mi tiempo a LogPose, mi proyecto más grande, que nace de uno de
				mis hobbies preferidos: el anime.
			</Text>
			<Flex gap="3" wrap="wrap">
				<Button size={{ initial: "3", sm: "2" }} asChild>
					<a href="mailto:herrerofernando.94@gmail.com">Escríbeme</a>
				</Button>
				<Button size={{ initial: "3", sm: "2" }} variant="outline" asChild>
					<a
						// Late cuando el barco llega al faro (`sea.module.css`).
						data-logpose
						href={LOGPOSE_URL}
					>
						Ver LogPose
					</a>
				</Button>
			</Flex>
		</>
	);
}
