"use client";

import {
	Button,
	Flex,
	Link,
	Text,
	TextArea,
	TextField,
} from "@radix-ui/themes";
import { CheckCircleIcon } from "@phosphor-icons/react";
import { type SubmitEvent, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { useLang } from "@/use-lang";

const EMAIL = "herrerofernando.94@gmail.com";

const TEXT = {
	es: {
		title: "¿Hablamos?",
		lead: "Si tienes un proyecto, quieres mejorar una web o buscas a alguien para tu equipo, cuéntamelo.",
		name: "Nombre",
		email: "Correo",
		message: "Mensaje",
		privacy: `Soy Fernando Herrero y usaré tus datos solo para responderte, porque me has escrito. El mensaje se guarda en Netlify (Estados Unidos), que usa Akismet para filtrar el spam. Lo borro como mucho un año después de nuestro último mensaje. Para ver, corregir o borrar tus datos, escríbeme a ${EMAIL}. También puedes reclamar ante la Agencia Española de Protección de Datos.`,
		send: "Enviar mensaje",
		sending: "Enviando…",
		sent: ["¡Mensaje enviado!", "Gracias, te responderé por correo."],
		again: "Escribir otro",
		failed: `No se ha podido enviar. Inténtalo otra vez o escríbeme a ${EMAIL}.`,
		also: ["También puedes escribirme a", "o encontrarme en", "y"],
	},
	en: {
		title: "Shall we talk?",
		lead: "If you have a project, want to improve a website or are looking for someone to join your team, tell me about it.",
		name: "Name",
		email: "Email",
		message: "Message",
		privacy: `I'm Fernando Herrero and I'll use your details only to reply to you, because you wrote to me. The message is stored on Netlify (United States), which uses Akismet to filter spam. I delete it at most one year after our last message. To see, correct or delete your details, write to me at ${EMAIL}. You can also file a complaint with the Spanish Data Protection Agency (AEPD).`,
		send: "Send message",
		sending: "Sending…",
		sent: ["Message sent!", "Thanks, I'll reply by email."],
		again: "Write another",
		failed: `It couldn't be sent. Try again or write to me at ${EMAIL}.`,
		also: ["You can also write to me at", "or find me on", "and"],
	},
};

export function ContactWindow() {
	const text = TEXT[useLang()];
	const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
		"idle",
	);
	const nameRef = useRef<HTMLInputElement>(null);

	const again = () => {
		// El formulario tiene que estar pintado para llevar el foco a su primer campo.
		flushSync(() => setStatus("idle"));
		nameRef.current?.focus();
	};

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
			setStatus("sent");
		} catch {
			setStatus("failed");
		}
	};

	return (
		<>
			<Text as="p" size={{ initial: "6", sm: "8" }} weight="bold">
				{text.title}
			</Text>
			<Text as="p" size="4">
				{text.lead}
			</Text>
			{status === "sent" ? (
				<Flex direction="column" align="start" gap="3">
					<CheckCircleIcon
						size={48}
						weight="fill"
						className="text-green-9"
						aria-hidden
					/>
					{/* El foco viene aquí para que el lector de pantalla lo lea. */}
					<Text
						as="p"
						size="5"
						weight="bold"
						tabIndex={-1}
						ref={(el) => el?.focus()}
					>
						{text.sent[0]}
					</Text>
					<Text as="p">{text.sent[1]}</Text>
					<Button
						size={{ initial: "3", sm: "2" }}
						variant="outline"
						onClick={again}
					>
						{text.again}
					</Button>
				</Flex>
			) : (
				<Flex direction="column" gap="3" asChild>
					{/* Sin `method`, enviarlo antes de que cargue la página pondría los datos en la dirección. */}
					<form action="/__forms.html" method="post" onSubmit={send}>
						<input type="hidden" name="form-name" value="contacto" />
						{/* Trampa para robots: una persona no lo ve. */}
						<input name="bot-field" autoComplete="off" hidden />
						<label>
							<Text as="span" weight="bold">
								{text.name}
							</Text>
							<TextField.Root
								ref={nameRef}
								name="name"
								size="3"
								autoComplete="name"
								required
							/>
						</label>
						<label>
							<Text as="span" weight="bold">
								{text.email}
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
								{text.message}
							</Text>
							<TextArea name="message" size="3" rows={3} required />
						</label>
						<Text as="p" size="2" color="gray">
							{text.privacy}
						</Text>
						<div>
							<Button
								size={{ initial: "3", sm: "2" }}
								// `disabled` le quitaría el foco al teclado.
								aria-disabled={status === "sending"}
							>
								{status === "sending" ? text.sending : text.send}
							</Button>
							<Text as="p" role="status" color="red" className="not-empty:mt-3">
								{status === "failed" && text.failed}
							</Text>
						</div>
					</form>
				</Flex>
			)}
			<Text as="p">
				{text.also[0]} <Link href={`mailto:${EMAIL}`}>{EMAIL}</Link>{" "}
				{text.also[1]}{" "}
				<Link href="https://www.linkedin.com/in/fernando-herrero-nunez/">
					LinkedIn
				</Link>{" "}
				{text.also[2]}{" "}
				<Link href="https://github.com/Fernando-Herrero">GitHub</Link>.
			</Text>
		</>
	);
}
