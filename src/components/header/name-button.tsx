"use client";

import { FloppyDiskIcon } from "@phosphor-icons/react";
import { useState } from "react";

import styles from "@/components/header/name-button.module.css";

const NAME = "Fernando Herrero";

export function NameButton() {
	const [presses, setPresses] = useState(0);
	// Premio: cada cinco pulsaciones el disco gira el doble y las letras saltan más.
	const isBonus = presses % 5 === 0;

	return (
		<button
			type="button"
			aria-label={NAME}
			// El dedo acierta en 44 px, aunque el dibujo sea menor.
			className="relative flex cursor-pointer outline-offset-4 narrow:[zoom:0.8] outline-iris-11 before:absolute before:-inset-1.5 focus-visible:outline-2"
			onClick={() => setPresses(presses + 1)}
		>
			<span
				// Al cambiar la clave se monta de nuevo: pulsar deprisa empieza de cero.
				key={presses}
				aria-hidden
				className={`flex items-center gap-2 whitespace-pre ${presses ? styles.play : ""} ${isBonus ? styles.bonus : ""}`}
			>
				<FloppyDiskIcon size={32} weight="duotone" className="text-iris-11" />
				{/* Letra a letra solo para la vista: el lector lee el nombre del botón. */}
				<span>
					{[...NAME].map((letter, index) => (
						<span
							key={index}
							// Siempre en bloque: tras la primera pulsación el texto no cambia de sitio.
							className="inline-block"
							// Empiezan cuando el disco ya está dentro, como si se leyera.
							style={{ animationDelay: `${400 + index * 35}ms` }}
						>
							{letter}
						</span>
					))}
				</span>
			</span>
		</button>
	);
}
