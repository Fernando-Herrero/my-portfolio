import { Button, Heading, Text } from "@radix-ui/themes";

import { useLang } from "@/use-lang";

const TEXT = {
	es: {
		title: "Una web para fans de One Piece",
		lead: "Para marcar los episodios que has visto, subir de nivel y compartir publicaciones con otros fans.",
		soon: "Disponible próximamente",
		featuresTitle: "Qué podrás hacer",
		features: [
			"Recorrer la serie: 11 sagas, 54 arcos y 1180 episodios.",
			"Ganar experiencia con cada episodio y desbloquear avatares.",
			"Publicar con imágenes, dar me gusta, guardar y compartir.",
			"Seguir a otros fans y comparar tu progreso con el suyo.",
			"Comentar las publicaciones y recibir notificaciones.",
			"Coleccionar cartas y buscar a otros fans.",
			"Usarla en español, inglés o japonés.",
		],
		forYouTitle: "Para vosotros",
		forYou:
			"Me enorgullece compartir con vosotros este proyecto. Espero que lo disfrutéis tanto como yo haciéndolo y que valoréis todo el trabajo que hay detrás. ¡Adelante!",
		builtTitle: "Cómo está hecha",
		built:
			"La web usa Next.js, React, TypeScript, Tailwind CSS, Radix Themes, TanStack Query, TanStack Form, GSAP, Lenis e i18next. El servidor usa NestJS, MongoDB y Cloudinary. oRPC y Zod conectan las dos partes, en un monorepo con Turborepo.",
	},
	en: {
		title: "A website for One Piece fans",
		lead: "To track the episodes you've watched, level up and share posts with other fans.",
		soon: "Coming soon",
		featuresTitle: "What you'll be able to do",
		features: [
			"Work through the series: 11 sagas, 54 arcs and 1180 episodes.",
			"Earn experience with every episode and unlock avatars.",
			"Post with images, like, save and share.",
			"Follow other fans and compare your progress with theirs.",
			"Comment on posts and get notifications.",
			"Collect cards and find other fans.",
			"Use it in Spanish, English or Japanese.",
		],
		forYouTitle: "For you",
		forYou:
			"I'm proud to share this project with you. I hope you enjoy it as much as I enjoyed making it, and that you appreciate all the work behind it. Go ahead!",
		builtTitle: "How it's built",
		built:
			"The website uses Next.js, React, TypeScript, Tailwind CSS, Radix Themes, TanStack Query, TanStack Form, GSAP, Lenis and i18next. The server uses NestJS, MongoDB and Cloudinary. oRPC and Zod connect the two, in a Turborepo monorepo.",
	},
};

export function LogPoseWindow() {
	const text = TEXT[useLang()];

	return (
		<>
			<Text as="p" size={{ initial: "6", sm: "8" }} weight="bold">
				{text.title}
			</Text>
			<Text as="p" size="4">
				{text.lead}
			</Text>
			{/* Se abre cuando su servidor esté publicado: sin él no se puede usar. */}
			<Button size={{ initial: "3", sm: "2" }} className="self-start" disabled>
				{text.soon}
			</Button>
			<Heading as="h3" size="4">
				{text.featuresTitle}
			</Heading>
			<ul className="list-disc space-y-1 pl-5">
				{text.features.map((feature) => (
					<li key={feature}>{feature}</li>
				))}
			</ul>
			<Heading as="h3" size="4">
				{text.forYouTitle}
			</Heading>
			<Text as="p">{text.forYou}</Text>
			<Heading as="h3" size="4">
				{text.builtTitle}
			</Heading>
			<Text as="p">{text.built}</Text>
		</>
	);
}
