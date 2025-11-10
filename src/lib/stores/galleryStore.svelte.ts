import type { Hat } from '$lib/types/hat.types';

// Pre-made hat designs for Clawd (32 pixels wide, scaled for 32x25 Clawd)
export const presetHats: Hat[] = [
	{
		id: 'top-hat',
		name: 'Top Hat',
		width: 32,
		height: 12,
		pixels: [
			// Hat crown (tall - 4 pixels tall, 8 pixels wide, centered)
			...Array.from({ length: 8 }, (_, i) => ({ x: 12 + i, y: -4, color: '#000000' })),
			...Array.from({ length: 8 }, (_, i) => ({ x: 12 + i, y: -3, color: '#000000' })),
			...Array.from({ length: 8 }, (_, i) => ({ x: 12 + i, y: -2, color: '#000000' })),
			...Array.from({ length: 8 }, (_, i) => ({ x: 12 + i, y: -1, color: '#000000' })),
			// Hat brim (wide - 16 pixels wide, centered)
			...Array.from({ length: 16 }, (_, i) => ({ x: 8 + i, y: 0, color: '#000000' })),
			...Array.from({ length: 16 }, (_, i) => ({ x: 8 + i, y: 1, color: '#000000' }))
		],
		createdAt: new Date()
	},
	{
		id: 'beanie',
		name: 'Cozy Beanie',
		width: 32,
		height: 12,
		pixels: [
			// Pom-pom (3x3 pixels on top, centered)
			...Array.from({ length: 3 }, (_, i) => ({ x: 14 + i, y: -6, color: '#ff1493' })),
			...Array.from({ length: 3 }, (_, i) => ({ x: 14 + i, y: -5, color: '#ff1493' })),
			...Array.from({ length: 3 }, (_, i) => ({ x: 14 + i, y: -4, color: '#ff1493' })),
			// Hat body (purple, rounded)
			...Array.from({ length: 14 }, (_, i) => ({ x: 9 + i, y: -3, color: '#7f00ff' })),
			...Array.from({ length: 16 }, (_, i) => ({ x: 8 + i, y: -2, color: '#7f00ff' })),
			...Array.from({ length: 16 }, (_, i) => ({ x: 8 + i, y: -1, color: '#7f00ff' })),
			// Brim (indigo)
			...Array.from({ length: 16 }, (_, i) => ({ x: 8 + i, y: 0, color: '#4b0082' })),
			...Array.from({ length: 16 }, (_, i) => ({ x: 8 + i, y: 1, color: '#4b0082' }))
		],
		createdAt: new Date()
	},
	{
		id: 'crown',
		name: 'Royal Crown',
		width: 32,
		height: 12,
		pixels: [
			// Crown points (5 points across)
			...Array.from({ length: 2 }, (_, i) => ({ x: 9 + i, y: -4, color: '#ffd700' })),
			...Array.from({ length: 2 }, (_, i) => ({ x: 13 + i, y: -4, color: '#ffd700' })),
			...Array.from({ length: 2 }, (_, i) => ({ x: 17 + i, y: -4, color: '#ffd700' })),
			...Array.from({ length: 2 }, (_, i) => ({ x: 21 + i, y: -4, color: '#ffd700' })),
			// Crown body (gold)
			...Array.from({ length: 14 }, (_, i) => ({ x: 9 + i, y: -3, color: '#ffd700' })),
			...Array.from({ length: 14 }, (_, i) => ({ x: 9 + i, y: -2, color: '#ffd700' })),
			...Array.from({ length: 14 }, (_, i) => ({ x: 9 + i, y: -1, color: '#ffd700' })),
			...Array.from({ length: 16 }, (_, i) => ({ x: 8 + i, y: 0, color: '#ffd700' })),
			// Jewels (red and blue, centered)
			{ x: 13, y: -1, color: '#ff0000' },
			{ x: 14, y: -1, color: '#ff0000' },
			{ x: 17, y: -1, color: '#0000ff' },
			{ x: 18, y: -1, color: '#0000ff' }
		],
		createdAt: new Date()
	},
	{
		id: 'baseball-cap',
		name: 'Baseball Cap',
		width: 32,
		height: 12,
		pixels: [
			// Cap dome (red, rounded)
			...Array.from({ length: 10 }, (_, i) => ({ x: 11 + i, y: -3, color: '#ff0000' })),
			...Array.from({ length: 12 }, (_, i) => ({ x: 10 + i, y: -2, color: '#ff0000' })),
			...Array.from({ length: 14 }, (_, i) => ({ x: 9 + i, y: -1, color: '#ff0000' })),
			...Array.from({ length: 16 }, (_, i) => ({ x: 8 + i, y: 0, color: '#ff0000' })),
			// Brim (brown, extending forward)
			...Array.from({ length: 8 }, (_, i) => ({ x: 6 + i, y: 1, color: '#8b4513' })),
			...Array.from({ length: 10 }, (_, i) => ({ x: 5 + i, y: 2, color: '#8b4513' })),
			...Array.from({ length: 8 }, (_, i) => ({ x: 4 + i, y: 3, color: '#8b4513' }))
		],
		createdAt: new Date()
	},
	{
		id: 'witch-hat',
		name: 'Witch Hat',
		width: 32,
		height: 12,
		pixels: [
			// Hat point (tall, purple)
			{ x: 15, y: -10, color: '#4b0082' },
			{ x: 16, y: -10, color: '#4b0082' },
			...Array.from({ length: 2 }, (_, i) => ({ x: 15 + i, y: -9, color: '#4b0082' })),
			...Array.from({ length: 4 }, (_, i) => ({ x: 14 + i, y: -8, color: '#4b0082' })),
			...Array.from({ length: 6 }, (_, i) => ({ x: 13 + i, y: -7, color: '#4b0082' })),
			...Array.from({ length: 8 }, (_, i) => ({ x: 12 + i, y: -6, color: '#4b0082' })),
			...Array.from({ length: 10 }, (_, i) => ({ x: 11 + i, y: -5, color: '#4b0082' })),
			...Array.from({ length: 12 }, (_, i) => ({ x: 10 + i, y: -4, color: '#4b0082' })),
			...Array.from({ length: 14 }, (_, i) => ({ x: 9 + i, y: -3, color: '#4b0082' })),
			...Array.from({ length: 16 }, (_, i) => ({ x: 8 + i, y: -2, color: '#4b0082' })),
			// Wide brim
			...Array.from({ length: 20 }, (_, i) => ({ x: 6 + i, y: -1, color: '#4b0082' })),
			...Array.from({ length: 22 }, (_, i) => ({ x: 5 + i, y: 0, color: '#4b0082' }))
		],
		createdAt: new Date()
	},
	{
		id: 'chef-hat',
		name: 'Chef Hat',
		width: 32,
		height: 12,
		pixels: [
			// Puffy top (white, rounded)
			...Array.from({ length: 10 }, (_, i) => ({ x: 11 + i, y: -6, color: '#ffffff' })),
			...Array.from({ length: 12 }, (_, i) => ({ x: 10 + i, y: -5, color: '#ffffff' })),
			...Array.from({ length: 14 }, (_, i) => ({ x: 9 + i, y: -4, color: '#ffffff' })),
			...Array.from({ length: 14 }, (_, i) => ({ x: 9 + i, y: -3, color: '#ffffff' })),
			...Array.from({ length: 14 }, (_, i) => ({ x: 9 + i, y: -2, color: '#ffffff' })),
			...Array.from({ length: 12 }, (_, i) => ({ x: 10 + i, y: -1, color: '#ffffff' })),
			// Band (light gray)
			...Array.from({ length: 16 }, (_, i) => ({ x: 8 + i, y: 0, color: '#c0c0c0' })),
			...Array.from({ length: 16 }, (_, i) => ({ x: 8 + i, y: 1, color: '#c0c0c0' }))
		],
		createdAt: new Date()
	},
	{
		id: 'party-hat',
		name: 'Party Hat',
		width: 32,
		height: 12,
		pixels: [
			// Hat point (colorful stripes)
			{ x: 15, y: -10, color: '#ff00ff' },
			{ x: 16, y: -10, color: '#ff00ff' },
			...Array.from({ length: 2 }, (_, i) => ({ x: 15 + i, y: -9, color: '#ff00ff' })),
			...Array.from({ length: 4 }, (_, i) => ({ x: 14 + i, y: -8, color: '#ffff00' })),
			...Array.from({ length: 6 }, (_, i) => ({ x: 13 + i, y: -7, color: '#ffff00' })),
			...Array.from({ length: 8 }, (_, i) => ({ x: 12 + i, y: -6, color: '#00ffff' })),
			...Array.from({ length: 10 }, (_, i) => ({ x: 11 + i, y: -5, color: '#00ffff' })),
			...Array.from({ length: 12 }, (_, i) => ({ x: 10 + i, y: -4, color: '#ff00ff' })),
			...Array.from({ length: 14 }, (_, i) => ({ x: 9 + i, y: -3, color: '#ff00ff' })),
			...Array.from({ length: 16 }, (_, i) => ({ x: 8 + i, y: -2, color: '#ffff00' })),
			// Base
			...Array.from({ length: 18 }, (_, i) => ({ x: 7 + i, y: -1, color: '#ff00ff' })),
			...Array.from({ length: 20 }, (_, i) => ({ x: 6 + i, y: 0, color: '#ff00ff' }))
		],
		createdAt: new Date()
	},
	{
		id: 'santa-hat',
		name: 'Santa Hat',
		width: 32,
		height: 12,
		pixels: [
			// White pom-pom
			...Array.from({ length: 4 }, (_, i) => ({ x: 6 + i, y: -10, color: '#ffffff' })),
			...Array.from({ length: 4 }, (_, i) => ({ x: 6 + i, y: -9, color: '#ffffff' })),
			...Array.from({ length: 4 }, (_, i) => ({ x: 6 + i, y: -8, color: '#ffffff' })),
			// Hat body (red, angled)
			...Array.from({ length: 6 }, (_, i) => ({ x: 8 + i, y: -7, color: '#ff0000' })),
			...Array.from({ length: 8 }, (_, i) => ({ x: 10 + i, y: -6, color: '#ff0000' })),
			...Array.from({ length: 10 }, (_, i) => ({ x: 11 + i, y: -5, color: '#ff0000' })),
			...Array.from({ length: 12 }, (_, i) => ({ x: 12 + i, y: -4, color: '#ff0000' })),
			...Array.from({ length: 14 }, (_, i) => ({ x: 13 + i, y: -3, color: '#ff0000' })),
			...Array.from({ length: 14 }, (_, i) => ({ x: 13 + i, y: -2, color: '#ff0000' })),
			// White trim
			...Array.from({ length: 16 }, (_, i) => ({ x: 8 + i, y: -1, color: '#ffffff' })),
			...Array.from({ length: 16 }, (_, i) => ({ x: 8 + i, y: 0, color: '#ffffff' }))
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
