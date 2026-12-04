"use client";

import { usePathname } from "next/navigation";

import type { Lang } from "@/i18n";

// Aparte de `i18n.ts`: las páginas del servidor también importan las ventanas, y este hook es solo de cliente.
export const useLang = (): Lang =>
	/^\/en(\/|$)/.test(usePathname()) ? "en" : "es";
