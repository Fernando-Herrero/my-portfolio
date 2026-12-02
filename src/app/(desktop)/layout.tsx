import { Boot } from "@/components/boot";
import { Desktop } from "@/components/desktop";

export default function DesktopLayout({ children }: LayoutProps<"/">) {
	return (
		<>
			<Boot />
			<Desktop />
			{children}
		</>
	);
}
