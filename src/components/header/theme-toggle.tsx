"use client";

import { CircleHalfIcon } from "@phosphor-icons/react";
import { IconButton } from "@radix-ui/themes";
import { useTheme } from "next-themes";

import { useLang } from "@/use-lang";

export function ThemeToggle() {
	const { resolvedTheme, setTheme } = useTheme();
	const lang = useLang();

	return (
		<IconButton
			variant="outline"
			color="gray"
			className="relative before:absolute before:-inset-1.5"
			aria-label={
				lang === "es"
					? "Cambiar entre modo claro y oscuro"
					: "Switch between light and dark mode"
			}
			onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
		>
			<CircleHalfIcon aria-hidden />
		</IconButton>
	);
}
