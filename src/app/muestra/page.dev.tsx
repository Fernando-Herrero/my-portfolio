import { XIcon } from "@phosphor-icons/react/dist/ssr";
import {
	Button,
	Container,
	Flex,
	Grid,
	Heading,
	IconButton,
	Text,
} from "@radix-ui/themes";
import { VT323 } from "next/font/google";

import { ThemeToggle } from "@/components/theme-toggle";
import { Window } from "@/components/window";

const pixelFont = VT323({ weight: "400", subsets: ["latin"] });

const COLORS = [
	{ name: "Fondo", value: "var(--desktop)" },
	{ name: "Ventana", value: "var(--window)" },
	{ name: "Principal", value: "var(--iris-9)" },
	{ name: "Enlace", value: "var(--iris-11)" },
	{ name: "Texto", value: "var(--gray-12)" },
	{ name: "Texto suave", value: "var(--gray-11)" },
];

const BOOT_LINES = [
	"React, TypeScript, Next.js: correcto",
	"LogPose: cargado",
	"1994 ... 2026",
	"Pulsa para empezar",
];

export default function SamplePage() {
	return (
		<Container size="2" px="4" py="6" asChild>
			<main>
				<Flex direction="column" gap="5">
					<Flex justify="between" align="center" gap="4" asChild>
						<header>
							<Heading as="h1" size="5">
								Página de muestra
							</Heading>
							<ThemeToggle />
						</header>
					</Flex>

					<Window title="Colores">
						<Grid columns={{ initial: "2", sm: "3" }} gap="3" asChild>
							<ul>
								{COLORS.map(({ name, value }) => (
									<li key={name}>
										<div
											className="h-14 border border-gray-8"
											style={{ background: value }}
										/>
										<Text size="2">{name}</Text>
									</li>
								))}
							</ul>
						</Grid>
					</Window>

					<Window title="Botones">
						<Flex gap="4" align="center" wrap="wrap">
							<Button>Escríbeme</Button>
							<Button variant="outline">Ver el código</Button>
							<Button variant="ghost">Saltar</Button>
							<IconButton
								variant="outline"
								color="gray"
								aria-label="Cerrar ventana"
							>
								<XIcon aria-hidden />
							</IconButton>
						</Flex>
					</Window>

					<Window title="Textos">
						<Heading as="h3" size="6">
							Título dentro de una ventana
						</Heading>
						<Text as="p">Texto normal, para leer.</Text>
						<Text as="p" color="gray">
							Texto suave, para detalles.
						</Text>
					</Window>

					<Window title="Arranque">
						<ul
							className={`${pixelFont.className} bg-black p-4 text-2xl text-white`}
						>
							{BOOT_LINES.map((line) => (
								<li key={line}>&gt; {line}</li>
							))}
						</ul>
					</Window>
				</Flex>
			</main>
		</Container>
	);
}
