import type { Hat } from '$lib/types/hat.types';

// Pre-made hat designs for Clawd (8 pixels wide, positioned above his head)
export const presetHats: Hat[] = [
	{
		id: 'top-hat',
		name: 'Top Hat',
		width: 8,
		height: 6,
		pixels: [
			// Hat brim (wide)
			{ x: 2, y: 0, color: '#000000' },
			{ x: 3, y: 0, color: '#000000' },
			{ x: 4, y: 0, color: '#000000' },
			{ x: 5, y: 0, color: '#000000' },
			// Hat crown (tall)
			{ x: 3, y: -1, color: '#000000' },
			{ x: 4, y: -1, color: '#000000' },
			{ x: 3, y: -2, color: '#000000' },
			{ x: 4, y: -2, color: '#000000' },
			{ x: 3, y: -3, color: '#000000' },
			{ x: 4, y: -3, color: '#000000' }
		],
		createdAt: new Date()
	},
	{
		id: 'beanie',
		name: 'Cozy Beanie',
		width: 8,
		height: 6,
		pixels: [
			// Pom-pom
			{ x: 3, y: -3, color: '#ff1493' },
			{ x: 4, y: -3, color: '#ff1493' },
			// Hat body
			{ x: 2, y: -2, color: '#7f00ff' },
			{ x: 3, y: -2, color: '#7f00ff' },
			{ x: 4, y: -2, color: '#7f00ff' },
			{ x: 5, y: -2, color: '#7f00ff' },
			{ x: 2, y: -1, color: '#7f00ff' },
			{ x: 3, y: -1, color: '#7f00ff' },
			{ x: 4, y: -1, color: '#7f00ff' },
			{ x: 5, y: -1, color: '#7f00ff' },
			// Brim
			{ x: 2, y: 0, color: '#4b0082' },
			{ x: 3, y: 0, color: '#4b0082' },
			{ x: 4, y: 0, color: '#4b0082' },
			{ x: 5, y: 0, color: '#4b0082' }
		],
		createdAt: new Date()
	},
	{
		id: 'crown',
		name: 'Royal Crown',
		width: 8,
		height: 6,
		pixels: [
			// Crown points
			{ x: 2, y: -2, color: '#ffd700' },
			{ x: 4, y: -2, color: '#ffd700' },
			// Crown body
			{ x: 2, y: -1, color: '#ffd700' },
			{ x: 3, y: -1, color: '#ffd700' },
			{ x: 4, y: -1, color: '#ffd700' },
			{ x: 5, y: -1, color: '#ffd700' },
			{ x: 2, y: 0, color: '#ffd700' },
			{ x: 3, y: 0, color: '#ffd700' },
			{ x: 4, y: 0, color: '#ffd700' },
			{ x: 5, y: 0, color: '#ffd700' },
			// Jewels
			{ x: 3, y: 0, color: '#ff0000' },
			{ x: 4, y: 0, color: '#0000ff' }
		],
		createdAt: new Date()
	},
	{
		id: 'baseball-cap',
		name: 'Baseball Cap',
		width: 8,
		height: 6,
		pixels: [
			// Cap dome
			{ x: 3, y: -1, color: '#ff0000' },
			{ x: 4, y: -1, color: '#ff0000' },
			{ x: 2, y: 0, color: '#ff0000' },
			{ x: 3, y: 0, color: '#ff0000' },
			{ x: 4, y: 0, color: '#ff0000' },
			{ x: 5, y: 0, color: '#ff0000' },
			// Brim
			{ x: 1, y: 1, color: '#8b4513' },
			{ x: 2, y: 1, color: '#8b4513' },
			{ x: 3, y: 1, color: '#8b4513' }
		],
		createdAt: new Date()
	},
	{
		id: 'witch-hat',
		name: 'Witch Hat',
		width: 8,
		height: 6,
		pixels: [
			// Hat point
			{ x: 3, y: -4, color: '#4b0082' },
			{ x: 3, y: -3, color: '#4b0082' },
			{ x: 4, y: -3, color: '#4b0082' },
			{ x: 2, y: -2, color: '#4b0082' },
			{ x: 3, y: -2, color: '#4b0082' },
			{ x: 4, y: -2, color: '#4b0082' },
			{ x: 5, y: -2, color: '#4b0082' },
			// Brim (wide)
			{ x: 1, y: -1, color: '#4b0082' },
			{ x: 2, y: -1, color: '#4b0082' },
			{ x: 3, y: -1, color: '#4b0082' },
			{ x: 4, y: -1, color: '#4b0082' },
			{ x: 5, y: -1, color: '#4b0082' },
			{ x: 6, y: -1, color: '#4b0082' }
		],
		createdAt: new Date()
	},
	{
		id: 'chef-hat',
		name: 'Chef Hat',
		width: 8,
		height: 6,
		pixels: [
			// Puffy top
			{ x: 2, y: -3, color: '#ffffff' },
			{ x: 3, y: -3, color: '#ffffff' },
			{ x: 4, y: -3, color: '#ffffff' },
			{ x: 5, y: -3, color: '#ffffff' },
			{ x: 2, y: -2, color: '#ffffff' },
			{ x: 3, y: -2, color: '#ffffff' },
			{ x: 4, y: -2, color: '#ffffff' },
			{ x: 5, y: -2, color: '#ffffff' },
			// Band
			{ x: 2, y: -1, color: '#ffffff' },
			{ x: 3, y: -1, color: '#ffffff' },
			{ x: 4, y: -1, color: '#ffffff' },
			{ x: 5, y: -1, color: '#ffffff' },
			{ x: 2, y: 0, color: '#c0c0c0' },
			{ x: 3, y: 0, color: '#c0c0c0' },
			{ x: 4, y: 0, color: '#c0c0c0' },
			{ x: 5, y: 0, color: '#c0c0c0' }
		],
		createdAt: new Date()
	},
	{
		id: 'party-hat',
		name: 'Party Hat',
		width: 8,
		height: 6,
		pixels: [
			// Hat point
			{ x: 3, y: -4, color: '#ff00ff' },
			// Upper
			{ x: 3, y: -3, color: '#ffff00' },
			{ x: 4, y: -3, color: '#ffff00' },
			// Middle
			{ x: 2, y: -2, color: '#00ffff' },
			{ x: 3, y: -2, color: '#00ffff' },
			{ x: 4, y: -2, color: '#00ffff' },
			{ x: 5, y: -2, color: '#00ffff' },
			// Base
			{ x: 2, y: -1, color: '#ff00ff' },
			{ x: 3, y: -1, color: '#ff00ff' },
			{ x: 4, y: -1, color: '#ff00ff' },
			{ x: 5, y: -1, color: '#ff00ff' }
		],
		createdAt: new Date()
	},
	{
		id: 'santa-hat',
		name: 'Santa Hat',
		width: 8,
		height: 6,
		pixels: [
			// White pom-pom
			{ x: 2, y: -4, color: '#ffffff' },
			{ x: 3, y: -4, color: '#ffffff' },
			// Hat body
			{ x: 2, y: -3, color: '#ff0000' },
			{ x: 3, y: -3, color: '#ff0000' },
			{ x: 4, y: -3, color: '#ff0000' },
			{ x: 3, y: -2, color: '#ff0000' },
			{ x: 4, y: -2, color: '#ff0000' },
			{ x: 5, y: -2, color: '#ff0000' },
			// White trim
			{ x: 2, y: -1, color: '#ffffff' },
			{ x: 3, y: -1, color: '#ffffff' },
			{ x: 4, y: -1, color: '#ffffff' },
			{ x: 5, y: -1, color: '#ffffff' }
		],
		createdAt: new Date()
	}
];

// Gallery store with saved hats
let savedHats = $state<Hat[]>([]);

export const galleryStore = {
	get presets() {
		return presetHats;
	},
	get saved() {
		return savedHats;
	},
	get all() {
		return [...presetHats, ...savedHats];
	},

	saveHat(hat: Hat) {
		const existingIndex = savedHats.findIndex((h) => h.id === hat.id);
		if (existingIndex !== -1) {
			savedHats[existingIndex] = hat;
			savedHats = [...savedHats];
		} else {
			savedHats = [...savedHats, hat];
		}
		// Save to localStorage
		if (typeof localStorage !== 'undefined') {
			localStorage.setItem('clawd-hats', JSON.stringify(savedHats));
		}
	},

	deleteHat(id: string) {
		savedHats = savedHats.filter((h) => h.id !== id);
		// Save to localStorage
		if (typeof localStorage !== 'undefined') {
			localStorage.setItem('clawd-hats', JSON.stringify(savedHats));
		}
	},

	loadFromStorage() {
		if (typeof localStorage !== 'undefined') {
			const stored = localStorage.getItem('clawd-hats');
			if (stored) {
				try {
					savedHats = JSON.parse(stored);
				} catch (e) {
					console.error('Failed to load saved hats:', e);
				}
			}
		}
	}
};
