export interface Pixel {
	x: number;
	y: number;
	color: string;
}

export interface Hat {
	id: string;
	name: string;
	width: number;
	height: number;
	pixels: Pixel[];
	createdAt: Date;
}

export interface HatDesign {
	grid: (string | null)[][];
	width: number;
	height: number;
}

export const CLAWD_COLORS = {
	body: '#ff9b7f', // salmon/peach
	eye: '#000000', // black
	transparent: 'transparent'
} as const;

export const HAT_COLORS = [
	'#ff0000', // red
	'#ff7f00', // orange
	'#ffff00', // yellow
	'#00ff00', // green
	'#00ffff', // cyan
	'#0000ff', // blue
	'#7f00ff', // purple
	'#ff00ff', // magenta
	'#ffffff', // white
	'#c0c0c0', // light gray
	'#808080', // gray
	'#000000', // black
	'#8b4513', // brown
	'#ffd700', // gold
	'#ff1493', // hot pink
	'#4b0082' // indigo
] as const;
