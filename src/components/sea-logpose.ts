import { useEffect, useState } from "react";

const POINTED = "main [data-logpose]:is(:hover, :focus-visible)";

/** Si el barco pone rumbo al faro: se señala o enfoca el enlace. */
export function useLogPoseCourse() {
	const [isPointed, setIsPointed] = useState(false);

	useEffect(() => {
		const off = new AbortController();
		const point = () => setIsPointed(Boolean(document.querySelector(POINTED)));

		for (const type of ["pointerover", "pointerout", "focusin", "focusout"])
			document.addEventListener(type, point, { signal: off.signal });
		return () => off.abort();
	}, []);

	return isPointed;
}
