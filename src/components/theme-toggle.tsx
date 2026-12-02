"use client";

import { CircleHalfIcon } from "@phosphor-icons/react";
import { IconButton } from "@radix-ui/themes";
import { useTheme } from "next-themes";

export function ThemeToggle() {
	const { resolvedTheme, setTheme } = useTheme();

	return (
		<IconButton
			variant="outline"
			color="gray"
			aria-label="Cambiar entre modo claro y oscuro"
			onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
		>
			<CircleHalfIcon aria-hidden />
		</IconButton>
	);
}
