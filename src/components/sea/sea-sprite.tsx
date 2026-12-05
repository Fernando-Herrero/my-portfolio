import styles from "./sea-boat.module.css";

// Cada letra es un píxel y su color está en `sea-boat.module.css`; el punto es hueco.
export const BOAT = [
	".......mff......",
	"......sm........",
	".....ssm.j......",
	"....sssm.jj.....",
	"....sssm.jj.....",
	"...ssssm.jjj....",
	"...ssssm.jjj....",
	"..sssssm.jjjj...",
	"..sssssm.jjjj...",
	".ssssssm.jjjjj..",
	".......m........",
	"hhhhhhhhhhhhhhhh",
	".kkkkkkkkkkkkkk.",
	"..kkkkkkkkkkk...",
];

export const LIGHTHOUSE = [
	".......k.......",
	"......kkk......",
	".....fffff.....",
	".....fffff.....",
	"....kkkkkkk....",
	".....sssss.....",
	".....rrrrr.....",
	".....sssss.....",
	".....rrrrr.....",
	"....sssssss....",
	"....rrrrrrr....",
	"....sssssss....",
	"..ggggggggggg..",
	"ggggggggggggggg",
];

// Los cráteres solo se ven en la luna: en el sol son del mismo color.
export const DISC = [
	".....oooooo.....",
	"...oooooooooo...",
	"..oooooooooooo..",
	".ooocccoooooooo.",
	".ooocccoooooooo.",
	"ooooooooooccoooo",
	"ooooooooooccoooo",
	"oooooooooooooooo",
	"oooccooooooooooo",
	"oooccooocccccooo",
	"ooooooooccccoooo",
	".oooooooccccooo.",
	".oooooooooooooo.",
	"..oooccooooooo..",
	"...oooooooooo...",
	".....oooooo.....",
];

export const CLOUD = [
	".........nnnnn..........",
	".......nnnnnnnnn..nnn...",
	"...nnnnnnnnnnnnnnnnnnn..",
	".nnnnnnnnnnnnnnnnnnnnnn.",
	"nnnnnnnnnnnnnnnnnnnnnnnn",
	"....nnnnnnnnnnnnnnnn....",
];

export const STAR = [
	"gg........",
	"..gg......",
	"....jj....",
	"......ss..",
	"........ss",
];

export const GULLS = [
	".gg...gg........",
	"g..g.g..g.......",
	"....g.....gg.gg.",
	".........g..g..g",
];

// `colors`: otra paleta, con una clase por letra, para dibujos fuera del mar.
export function Sprite({
	art,
	colors = styles,
}: {
	art: string[];
	colors?: Record<string, string>;
}) {
	const [{ length: columns } = ""] = art;

	return (
		<svg
			width={columns * 4}
			viewBox={`0 0 ${columns} ${art.length}`}
			shapeRendering="crispEdges"
		>
			{art.flatMap((row, y) =>
				// Un rectángulo por tramo de letras iguales, no por píxel.
				[...row.matchAll(/([^.])\1*/g)].map(({ 0: run, index }) => (
					<rect
						key={`${index}-${y}`}
						x={index}
						y={y}
						width={run.length}
						height="1"
						className={colors[run.charAt(0)]}
					/>
				)),
			)}
		</svg>
	);
}
