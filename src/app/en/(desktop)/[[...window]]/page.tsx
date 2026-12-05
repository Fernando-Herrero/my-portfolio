import type { Metadata } from "next";

import { alternates, enSlugs, slugOf } from "@/i18n";
import { WINDOWS } from "@/windows/windows";

type Props = PageProps<"/en/[[...window]]">;

export const dynamicParams = false;

export function generateStaticParams() {
	return enSlugs().map((slug) => ({ window: slug ? [slug] : [] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const slug = slugOf("en", (await params).window?.[0] ?? "");
	const current = WINDOWS.find((item) => item.slug === slug);

	return current
		? {
				title: `${current.title.en} · Fernando Herrero`,
				alternates: alternates(slug),
			}
		: {};
}

// Como en español: las ventanas las pinta el escritorio.
export default function WindowPage() {
	return null;
}
