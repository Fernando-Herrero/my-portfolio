import { Boot } from "@/components/boot/boot";
import { Desktop } from "@/components/desktop/desktop";
import { Sea } from "@/components/sea/sea";

export default function DesktopLayout({ children }: LayoutProps<"/">) {
	return (
		<>
			<Boot lang="es" />
			<Desktop />
			{children}
			<Sea />
		</>
	);
}
