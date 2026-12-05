import type { Metadata } from "next";

import { NOT_FOUND, NotFoundWindow } from "@/components/not-found-window";

export const metadata: Metadata = {
	title: "Error 404 · Fernando Herrero",
	description: NOT_FOUND.en.text,
};

export default function NotFound() {
	return <NotFoundWindow lang="en" />;
}
