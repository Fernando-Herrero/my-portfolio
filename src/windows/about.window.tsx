import { Text } from "@radix-ui/themes";

import { Window } from "@/components/window";

export function AboutWindow() {
	return (
		<Window title="Sobre mí">
			<Text as="p">
				Nunca supe qué quería hacer con mi vida. Probé con el deporte, luego con
				la nutrición, y un día hice la maleta y me fui a Manchester, donde viví
				casi cuatro años. De cada sitio me llevé algo, pero siempre volvía la
				misma pregunta: ¿y ahora qué?
			</Text>
			<Text as="p">
				Entonces encontré la programación y dejé de dar vueltas. Por primera
				vez, trabajar no me costaba. Todavía hoy, muchas veces, lo siento como
				un hobby más. Tardé en llegar, pero esta es mi vocación.
			</Text>
			<Text as="p">
				LogPose salió de esas ganas. Me hice una pregunta muy sencilla: ¿y si
				los fans de One Piece pudiéramos comentar juntos cada capítulo? Hice una
				primera versión con lo que sabía. Cuando aprendí más, la rehíce entera.
			</Text>
			<Text as="p">
				Y si no estoy delante de una pantalla, estaré entrenando o jugando al
				fútbol.
			</Text>
		</Window>
	);
}
