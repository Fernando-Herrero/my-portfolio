import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

export default {
	output: "export",
	// `global-not-found.tsx`: hay dos layouts raíz, uno por idioma.
	experimental: { globalNotFound: true },
	// `page.dev.tsx`: páginas que solo existen en desarrollo.
	pageExtensions: ["tsx", "ts", ...(isDev ? ["dev.tsx"] : [])],
} satisfies NextConfig;
