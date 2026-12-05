import type { Era } from "@/use-era";

import { HEROES_1994 } from "./1994";
import { HEROES_2004 } from "./2004";
import { HEROES_2026 } from "./2026";

// Salen del agua al pulsarla, uno tras otro, los de la época elegida.
export const HEROES: Record<Era, string[][]> = {
	1994: HEROES_1994,
	2004: HEROES_2004,
	2026: HEROES_2026,
};
