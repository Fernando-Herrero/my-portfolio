import { Button, Flex, Text } from "@radix-ui/themes";
import type { Metadata } from "next";
import Link from "next/link";

import { Root } from "@/components/root";
import { Window } from "@/components/desktop/window";

export const metadata: Metadata = { title: "Error 404 · Fernando Herrero" };

// Una sola página para los dos idiomas: la dirección que falta no dice cuál es.
export default function GlobalNotFound() {
	return (
		<Root lang="es">
			<main className="grid min-h-dvh place-items-center p-4">
				<Window title="Error 404" titleAs="h1" className="w-full max-w-md">
					<Text as="p" size="4">
						Esta página no existe.
					</Text>
					<Text as="p" color="gray" lang="en">
						This page doesn’t exist.
					</Text>
					<Flex gap="3" wrap="wrap">
						<Button size={{ initial: "3", sm: "2" }} asChild>
							<Link href="/">Ir a la portada</Link>
						</Button>
						<Button size={{ initial: "3", sm: "2" }} variant="outline" asChild>
							<Link href="/en" lang="en">
								Go to the home page
							</Link>
						</Button>
					</Flex>
				</Window>
			</main>
		</Root>
	);
}
