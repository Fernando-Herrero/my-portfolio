import type { Metadata } from "next";

import { WINDOWS } from "@/windows/windows";

type Props = PageProps<"/[[...window]]">;

export const dynamicParams = false;

export function generateStaticParams() {
	return WINDOWS.map(({ slug }) => ({ window: slug ? [slug] : [] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const slug = (await params).window?.[0] ?? "";
	const current = WINDOWS.find((item) => item.slug === slug);

	return current ? { title: `${current.title.es} · Fernando Herrero` } : {};
}

// Las ventanas las pinta el escritorio, que sigue montado al cambiar de dirección.
export default function WindowPage() {
	return null;
}
