import { Flex, Heading } from "@radix-ui/themes";
import {
	type CSSProperties,
	type PointerEventHandler,
	type PropsWithChildren,
	type ReactNode,
	useId,
} from "react";

type WindowProps = PropsWithChildren<{
	title: ReactNode;
	titleAs?: "h1" | "h2";
	action?: ReactNode;
	isActive?: boolean;
	onTitlePointerDown?: PointerEventHandler<HTMLElement>;
	className?: string;
	style?: CSSProperties & Record<`--${string}`, string>;
}>;

export function Window({
	title,
	titleAs = "h2",
	action,
	isActive = true,
	onTitlePointerDown,
	className = "",
	style,
	children,
}: WindowProps) {
	const titleId = useId();

	return (
		<section
			aria-labelledby={titleId}
			// El marco de cada época, en `era-frames.css`.
			data-frame
			data-active={isActive}
			className={`flex flex-col border border-gray-8 bg-(--window) shadow-[4px_4px_0_var(--gray-a5)] ${isActive ? "" : "dark:border-gray-10"} ${className}`}
			style={style}
		>
			<Flex
				justify="between"
				align="center"
				px="3"
				py="2"
				data-titlebar
				className={`text-white ${isActive ? "bg-accent-9" : "bg-gray-11 dark:bg-gray-8"} ${onTitlePointerDown ? "select-none sm:cursor-grab" : ""}`}
				onPointerDown={onTitlePointerDown}
			>
				<Heading id={titleId} as={titleAs} size="2">
					{title}
				</Heading>
				{action}
			</Flex>
			<Flex
				direction="column"
				gap="4"
				p="5"
				// En móvil, de las de detrás solo se ve el título: su contenido asomaría por debajo.
				className={`min-h-0 overflow-y-auto ${isActive ? "" : "max-sm:hidden"}`}
				// Con teclado también se puede bajar por una ventana larga.
				tabIndex={isActive ? 0 : undefined}
			>
				{children}
			</Flex>
		</section>
	);
}
