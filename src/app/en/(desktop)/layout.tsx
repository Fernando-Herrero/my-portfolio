import { Boot } from "@/components/boot/boot";
import { Desktop } from "@/components/desktop/desktop";
import { Sea } from "@/components/sea/sea";

// Como `(es)/(desktop)/layout.tsx`. Fuera queda la 404, que va sin escritorio.
export default function DesktopLayout({ children }: LayoutProps<"/en">) {
	return (
		<>
			<Boot lang="en" />
			<Desktop />
			{children}
			<Sea />
		</>
	);
}
