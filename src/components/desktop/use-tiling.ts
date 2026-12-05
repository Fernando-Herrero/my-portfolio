import {
	useEffect,
	useEffectEvent,
	useLayoutEffect,
	useRef,
	useState,
} from "react";

import { type Tiles, tileWindows } from "@/components/desktop/tile";
import { href } from "@/i18n";
import { useLang } from "@/use-lang";
import { WINDOWS } from "@/windows/windows";

/** Dónde va cada ventana abierta. `moved` son los sitios donde las soltó la persona. */
export function useTiling(
	opened: string[],
	moved: Record<string, (typeof WINDOWS)[number]["place"]>,
	dragged: string | undefined,
	onResize: () => void,
) {
	const lang = useLang();
	const mainRef = useRef<HTMLElement>(null);
	const [tiles, setTiles] = useState<Tiles>({});

	const retile = useEffectEvent((kept: Tiles, isDrop = false) => {
		const main = mainRef.current;
		if (!main) return;

		const open = opened.flatMap((slug) => {
			const section = main
				.querySelector(`h2 a[href="${href(lang, slug)}"]`)
				?.closest("section");
			if (!section) return [];
			const place = WINDOWS.find((item) => item.slug === slug)?.place;
			if (!place) return [];
			const { offsetWidth: width, offsetHeight: height } = section;
			const { x, y } = moved[slug] ?? place;
			// El sitio de siempre descuenta el tamaño de la ventana: 100 % es pegada al borde.
			const [w, h] = moved[slug] ? [0, 0] : [width, height];
			const home = {
				x: (parseFloat(x) / 100) * (main.clientWidth - w),
				y: (parseFloat(y) / 100) * (main.clientHeight - h),
			};
			const isFixed = !isDrop && slug in moved;
			return { slug, width, height, home, isFixed, ...(kept[slug] ?? home) };
		});
		setTiles(
			tileWindows(open, {
				width: main.clientWidth,
				height: main.clientHeight,
			}),
		);
	});

	const onMainResize = useEffectEvent(() => {
		onResize();
		retile({});
	});

	// Al abrir o cerrar, no al traer una delante. Antes de pintar: no se ve el salto.
	const openKey = [...opened].sort().join();
	useLayoutEffect(() => retile(tiles), [openKey]);

	// Al soltar una, que es la de delante, se apartan todas las demás.
	const onDrop = useEffectEvent(() => {
		const { [opened.at(-1) ?? ""]: _, ...kept } = tiles;
		retile(kept, true);
	});
	useLayoutEffect(() => {
		if (dragged === undefined) onDrop();
	}, [dragged]);

	useEffect(() => {
		if (!mainRef.current) return;
		const observer = new ResizeObserver(() => onMainResize());
		observer.observe(mainRef.current);
		return () => observer.disconnect();
	}, []);

	return { mainRef, tiles };
}
