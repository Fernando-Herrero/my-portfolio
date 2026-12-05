import { CheckCircleIcon, TrophyIcon } from "@phosphor-icons/react";

import { useLang } from "@/use-lang";
import styles from "@/windows/sent-badge.module.css";

const TEXT = {
	es: ["Logro desbloqueado", "Primer contacto"],
	en: ["Achievement unlocked", "First contact"],
};

// El premio al enviar Contacto, el de cada época. Es adorno: el texto de debajo ya dice que se envió.
export function SentBadge() {
	const [title, name] = TEXT[useLang()];

	return (
		<span aria-hidden>
			<span data-only="1994" className={styles.oneUp}>
				+1UP
			</span>
			<span data-only="2004" className={styles.achievement}>
				<TrophyIcon size={32} weight="fill" />
				<span>
					<span className="block text-xs">{title}</span>
					<span className="block font-bold">{name}</span>
				</span>
			</span>
			<span data-only="2026" className={styles.glass}>
				<CheckCircleIcon size={40} weight="fill" />
			</span>
		</span>
	);
}
