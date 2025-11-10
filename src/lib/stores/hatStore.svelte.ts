import type { Pixel, Hat } from '$lib/types/hat.types';

interface HatStore {
	currentPixels: Pixel[];
	gridWidth: number;
	gridHeight: number;
	currentColor: string;
	hatName: string;
}

const defaultState: HatStore = {
	currentPixels: [],
	gridWidth: 32,
	gridHeight: 12,
	currentColor: '#ff0000',
	hatName: 'Untitled Hat'
};

// Create a reactive store using Svelte 5 runes
let state = $state<HatStore>({ ...defaultState });

export const hatStore = {
	get currentPixels() {
		return state.currentPixels;
	},
	get gridWidth() {
		return state.gridWidth;
	},
	get gridHeight() {
		return state.gridHeight;
	},
	get currentColor() {
		return state.currentColor;
	},
	get hatName() {
		return state.hatName;
	},

	setPixel(x: number, y: number, color: string) {
		const key = `${x},${y}`;
		const existingIndex = state.currentPixels.findIndex((p) => p.x === x && p.y === y);

		if (color === 'transparent') {
			// Remove pixel if setting to transparent
			if (existingIndex !== -1) {
				state.currentPixels = state.currentPixels.filter((p) => !(p.x === x && p.y === y));
			}
		} else {
			// Add or update pixel
			const newPixel: Pixel = { x, y, color };
			if (existingIndex !== -1) {
				state.currentPixels[existingIndex] = newPixel;
				state.currentPixels = [...state.currentPixels];
			} else {
				state.currentPixels = [...state.currentPixels, newPixel];
			}
		}
	},

	setColor(color: string) {
		state.currentColor = color;
	},

	setDimensions(width: number, height: number) {
		state.gridWidth = width;
		state.gridHeight = height;
		// Clear pixels that are outside new bounds
		state.currentPixels = state.currentPixels.filter((p) => p.x < width && p.y < height);
	},

	loadHat(hat: Hat) {
		state.currentPixels = [...hat.pixels];
		state.gridWidth = hat.width;
		state.gridHeight = hat.height;
		state.hatName = hat.name;
	},

	clear() {
		state.currentPixels = [];
	},

	reset() {
		state = { ...defaultState };
	},

	setName(name: string) {
		state.hatName = name;
	},

	exportHat(): Hat {
		return {
			id: crypto.randomUUID(),
			name: state.hatName,
			width: state.gridWidth,
			height: state.gridHeight,
			pixels: [...state.currentPixels],
			createdAt: new Date()
		};
	}
};
