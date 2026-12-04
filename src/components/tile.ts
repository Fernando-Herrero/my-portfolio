const GAP = 16;

type Size = { width: number; height: number };
export type Spot = { x: number; y: number };
export type Tiles = Record<string, Spot>;
/** `home` es su sitio de siempre o donde la soltó la persona; `isFixed`, si no se aparta. */
export type Tile = Size & Spot & { slug: string; home: Spot; isFixed: boolean };

const overlap = (a: Spot & Size, b: Spot & Size) =>
	a.x < b.x + b.width + GAP &&
	b.x < a.x + a.width + GAP &&
	a.y < b.y + b.height + GAP &&
	b.y < a.y + a.height + GAP;

const isFree = (tile: Tile, others: Tile[]) =>
	others.every((other) => other.slug === tile.slug || !overlap(tile, other));

const distance = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.y - b.y);

/** El sitio libre más cercano: el suyo, o pegada a otra ventana o a un borde. */
function nearestSpot(tile: Tile, placed: Tile[], area: Size) {
	// Aunque la persona la dejara medio fuera de la pantalla.
	if (isFree(tile, placed)) return tile;

	const along = (axis: "x" | "y", side: "width" | "height") =>
		[
			tile[axis],
			0,
			area[side] - tile[side],
			...placed.flatMap((other) => [
				other[axis] - GAP - tile[side],
				other[axis] + other[side] + GAP,
			]),
		].filter((at) => at >= 0 && at + tile[side] <= area[side]);

	return along("x", "width")
		.flatMap((x) => along("y", "height").map((y) => ({ ...tile, x, y })))
		.filter((spot) => isFree(spot, placed))
		.sort((a, b) => distance(a, tile) - distance(b, tile))[0];
}

/** Aparta las `pending` moviendo lo menos posible, o nada si no caben todas sin taparse. */
function settle(placed: Tile[], pending: Tile[], area: Size) {
	let best: Tile[] | undefined;
	let bestCost = Infinity;

	// simplificación: prueba todos los órdenes, vale hasta unas 8 ventanas.
	const visit = (placed: Tile[], pending: Tile[], cost: number) => {
		if (cost >= bestCost) return;
		if (!pending.length) {
			best = placed;
			bestCost = cost;
		}
		for (const tile of pending) {
			const spot = nearestSpot(tile, placed, area);
			const rest = pending.filter((other) => other !== tile);
			if (spot) visit([...placed, spot], rest, cost + distance(spot, tile));
		}
	};
	visit(placed, pending, 0);
	return best;
}

/** Devuelve a su sitio las apartadas que ya caben en él. */
function goHome(tiles: Tile[]) {
	return tiles.reduce(
		(all, { slug }) =>
			all.map((tile) => {
				const back = { ...tile, ...tile.home };
				return tile.slug === slug && isFree(back, all) ? back : tile;
			}),
		tiles,
	);
}

/** Aparta las ventanas para que quepa la de delante, que es la última. */
export function tileWindows(tiles: Tile[], area: Size): Tiles {
	// Dos vueltas: al volver una, puede dejar libre el sitio de otra.
	const all = goHome(goHome(tiles));
	const front = all.slice(-1);
	const others = all.slice(0, -1);
	// Si la persona la puso encima de otra, se respeta: las demás no la esquivan.
	const fixed = others.filter((tile) => tile.isFixed && isFree(tile, all));
	const free = others.filter(({ isFixed }) => !isFixed);

	// Si no caben todas, la que hace más que no se usa se queda detrás, tapada.
	for (let behind = 0; behind <= free.length; behind++) {
		const settled = settle([...front, ...fixed], free.slice(behind), area);
		if (settled)
			return Object.fromEntries(
				[...all, ...settled].map(({ slug, x, y }) => [slug, { x, y }]),
			);
	}
	return {};
}
