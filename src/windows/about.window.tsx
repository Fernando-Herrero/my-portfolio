import { Text } from "@radix-ui/themes";

import { useLang } from "@/use-lang";

const PARAGRAPHS = {
	es: [
		"Nunca supe qué quería hacer con mi vida. Probé con el deporte, luego con la nutrición, y un día hice la maleta y me fui a Manchester, donde viví casi cuatro años. De cada sitio me llevé algo, pero siempre volvía la misma pregunta: ¿y ahora qué?",
		"Entonces encontré la programación y dejé de dar vueltas. Por primera vez, trabajar no me costaba. Todavía hoy, muchas veces, lo siento como un hobby más. Tardé en llegar, pero ya estoy aquí.",
		"LogPose salió de esas ganas. Me hice una pregunta muy sencilla: ¿y si los fans de One Piece pudiéramos comentar juntos cada capítulo? Hice una primera versión con lo que sabía. Cuando aprendí más, la rehíce entera.",
		"Y si no estoy delante de una pantalla, estaré entrenando o jugando al fútbol.",
	],
	en: [
		"I never knew what I wanted to do with my life. I tried sport, then nutrition, and one day I packed my bags and moved to Manchester, where I lived for almost four years. I took something from every place, but the same question always came back: what now?",
		"Then I found programming and stopped going round in circles. For the first time, work didn't feel like an effort. Even today, it often feels like just another hobby. It took me a while to get here, but here I am.",
		"LogPose came out of that drive. I asked myself a very simple question: what if One Piece fans could talk about every episode together? I built a first version with what I knew. When I learned more, I rebuilt it from scratch.",
		"And if I'm not in front of a screen, I'll be training or playing football.",
	],
};

export function AboutWindow() {
	return PARAGRAPHS[useLang()].map((paragraph) => (
		<Text as="p" key={paragraph}>
			{paragraph}
		</Text>
	));
}
