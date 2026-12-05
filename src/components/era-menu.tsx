"use client";

import { ClockCounterClockwiseIcon } from "@phosphor-icons/react";
import { Button, DropdownMenu } from "@radix-ui/themes";

import { ERAS, setEra, useEra } from "@/use-era";
import { useLang } from "@/use-lang";

const TEXT = {
	es: { label: "Época del fondo" },
	en: { label: "Background era" },
};

// Las tres épocas, para el menú del móvil y para el botón del ordenador.
export function EraItems() {
	const era = useEra();

	return (
		<>
			<DropdownMenu.Label>{TEXT[useLang()].label}</DropdownMenu.Label>
			<DropdownMenu.RadioGroup
				value={era}
				onValueChange={(value) =>
					setEra(ERAS.find((option) => option === value) ?? "1994")
				}
			>
				{ERAS.map((option) => (
					<DropdownMenu.RadioItem key={option} value={option}>
						{option}
					</DropdownMenu.RadioItem>
				))}
			</DropdownMenu.RadioGroup>
		</>
	);
}

export function EraMenu() {
	const era = useEra();

	return (
		<DropdownMenu.Root>
			<DropdownMenu.Trigger>
				<Button
					variant="outline"
					color="gray"
					aria-label={`${TEXT[useLang()].label}: ${era}`}
				>
					<ClockCounterClockwiseIcon aria-hidden />
					{era}
				</Button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Content align="end">
				<EraItems />
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	);
}
