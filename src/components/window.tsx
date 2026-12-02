import { Flex, Heading } from "@radix-ui/themes";
import { type PropsWithChildren, useId } from "react";

type WindowProps = PropsWithChildren<{ title: string }>;

export function Window({ title, children }: WindowProps) {
	const titleId = useId();

	return (
		<section
			aria-labelledby={titleId}
			className="border border-gray-8 bg-(--window) shadow-[4px_4px_0_var(--gray-a5)]"
		>
			<Heading
				id={titleId}
				as="h2"
				size="2"
				className="bg-iris-9 px-3 py-2 text-white"
			>
				{title}
			</Heading>
			<Flex direction="column" gap="4" p="5">
				{children}
			</Flex>
		</section>
	);
}
