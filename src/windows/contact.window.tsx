"use client";

import {
	Button,
	Flex,
	Link,
	Text,
	TextArea,
	TextField,
} from "@radix-ui/themes";
import { type SubmitEvent, useState } from "react";

const EMAIL = "herrerofernando.94@gmail.com";

const MESSAGES = {
	idle: "",
	sending: "",
	sent: "Mensaje enviado. Gracias, te responderé por correo.",
	failed: `No se ha podido enviar. Inténtalo otra vez o escríbeme a ${EMAIL}.`,
};

export function ContactWindow() {
	const [status, setStatus] = useState<keyof typeof MESSAGES>("idle");

	const send = async (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (status === "sending") return;
		const form = event.currentTarget;
		setStatus("sending");

		try {
			const response = await fetch(form.action, {
				method: "POST",
				body: new URLSearchParams(
					Array.from(new FormData(form), ([name, value]) => [
						name,
						String(value),
					]),
				),
			});
			if (!response.ok) throw new Error(`${response.status}`);
			form.reset();
			setStatus("sent");
		} catch {
			setStatus("failed");
		}
	};

	return (
		<>
			<Text as="p" size={{ initial: "6", sm: "8" }} weight="bold">
				¿Hablamos?
			</Text>
			<Text as="p" size="4">
				Si tienes un proyecto, quieres mejorar una web o buscas a alguien para
				tu equipo, cuéntamelo.
			</Text>
			<Flex direction="column" gap="3" asChild>
				{/* Sin `method`, enviarlo antes de que cargue la página pondría los datos en la dirección. */}
				<form action="/__forms.html" method="post" onSubmit={send}>
					<input type="hidden" name="form-name" value="contacto" />
					{/* Trampa para robots: una persona no lo ve. */}
					<input name="bot-field" autoComplete="off" hidden />
					<label>
						<Text as="span" weight="bold">
							Nombre
						</Text>
						<TextField.Root name="name" size="3" autoComplete="name" required />
					</label>
					<label>
						<Text as="span" weight="bold">
							Correo
						</Text>
						<TextField.Root
							name="email"
							type="email"
							size="3"
							autoComplete="email"
							required
						/>
					</label>
					<label>
						<Text as="span" weight="bold">
							Mensaje
						</Text>
						<TextArea name="message" size="3" rows={3} required />
					</label>
					<Text as="p" size="2" color="gray">
						Soy Fernando Herrero y usaré tus datos solo para responderte, porque
						me has escrito. El mensaje se guarda en Netlify (Estados Unidos),
						que usa Akismet para filtrar el spam. Lo borro como mucho un año
						después de nuestro último mensaje. Para ver, corregir o borrar tus
						datos, escríbeme a {EMAIL}. También puedes reclamar ante la Agencia
						Española de Protección de Datos.
					</Text>
					<div>
						<Button
							size={{ initial: "3", sm: "2" }}
							// `disabled` le quitaría el foco al teclado.
							aria-disabled={status === "sending"}
						>
							{status === "sending" ? "Enviando…" : "Enviar mensaje"}
						</Button>
						<Text as="p" role="status" className="not-empty:mt-3">
							{MESSAGES[status]}
						</Text>
					</div>
				</form>
			</Flex>
			<Text as="p">
				También puedes escribirme a{" "}
				<Link href={`mailto:${EMAIL}`}>{EMAIL}</Link> o encontrarme en{" "}
				<Link href="https://www.linkedin.com/in/fernando-herrero-nunez/">
					LinkedIn
				</Link>{" "}
				y <Link href="https://github.com/Fernando-Herrero">GitHub</Link>.
			</Text>
		</>
	);
}
