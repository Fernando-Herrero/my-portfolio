export type Lang = "es" | "en";

// El español va en la raíz y el inglés bajo /en. Cada ventana se conoce por su dirección en español.
const EN_SLUGS: Record<string, string> = {
	"": "",
	logpose: "logpose",
	proyectos: "projects",
	"sobre-mi": "about",
	experiencia: "experience",
	tecnologias: "technologies",
	contacto: "contact",
};

export const href = (lang: Lang, slug: string) =>
	lang === "es" ? `/${slug}` : `/en${EN_SLUGS[slug] && `/${EN_SLUGS[slug]}`}`;

export const enSlugs = () => Object.values(EN_SLUGS);

// De la dirección en inglés a la ventana.
export const slugOf = (lang: Lang, path: string) =>
	lang === "es"
		? path
		: (Object.keys(EN_SLUGS).find((slug) => EN_SLUGS[slug] === path) ?? "");
