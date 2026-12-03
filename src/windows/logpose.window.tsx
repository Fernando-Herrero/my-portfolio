import { Button, Heading, Text } from "@radix-ui/themes";

export function LogPoseWindow() {
	return (
		<>
			<Text as="p" size={{ initial: "6", sm: "8" }} weight="bold">
				Una web para fans de One Piece
			</Text>
			<Text as="p" size="4">
				Para marcar los episodios que has visto, subir de nivel y compartir
				publicaciones con otros fans.
			</Text>
			{/* Se abre cuando su servidor esté publicado: sin él no se puede usar. */}
			<Button size={{ initial: "3", sm: "2" }} className="self-start" disabled>
				Disponible próximamente
			</Button>
			<Heading as="h3" size="4">
				Qué podrás hacer
			</Heading>
			<ul className="list-disc space-y-1 pl-5">
				<li>Recorrer la serie: 11 sagas, 54 arcos y 1180 episodios.</li>
				<li>Ganar experiencia con cada episodio y desbloquear avatares.</li>
				<li>Publicar con imágenes, dar me gusta, guardar y compartir.</li>
				<li>Seguir a otros fans y comparar tu progreso con el suyo.</li>
				<li>Comentar las publicaciones y recibir notificaciones.</li>
				<li>Coleccionar cartas y buscar a otros fans.</li>
				<li>Usarla en español, inglés o japonés.</li>
			</ul>
			<Heading as="h3" size="4">
				Para vosotros
			</Heading>
			<Text as="p">
				Me enorgullece compartir con vosotros este proyecto. Espero que lo
				disfrutéis tanto como yo haciéndolo y que valoréis todo el trabajo que
				hay detrás. ¡Adelante!
			</Text>
			<Heading as="h3" size="4">
				Cómo está hecha
			</Heading>
			<Text as="p">
				La web usa Next.js, React, TypeScript, Tailwind CSS, Radix Themes,
				TanStack Query, TanStack Form, GSAP, Lenis e i18next. El servidor usa
				NestJS, MongoDB y Cloudinary. oRPC y Zod conectan las dos partes, en un
				monorepo con Turborepo.
			</Text>
		</>
	);
}
