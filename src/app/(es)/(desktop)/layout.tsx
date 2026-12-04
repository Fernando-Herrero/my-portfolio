import { Boot } from "@/components/boot";
import { Desktop } from "@/components/desktop";
import { Sea } from "@/components/sea";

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
