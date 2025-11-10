import type { Hat, Pixel } from '$lib/types/hat.types';

export function downloadAsJSON(hat: Hat) {
	const dataStr = JSON.stringify(hat, null, 2);
	const dataBlob = new Blob([dataStr], { type: 'application/json' });
	const url = URL.createObjectURL(dataBlob);
	const link = document.createElement('a');
	link.href = url;
	link.download = `${hat.name.replace(/\s+/g, '-').toLowerCase()}.json`;
	link.click();
	URL.revokeObjectURL(url);
}

export function downloadAsPNG(hat: Hat, pixelSize: number = 20) {
	const canvas = document.createElement('canvas');
	canvas.width = hat.width * pixelSize;
	canvas.height = hat.height * pixelSize;
	const ctx = canvas.getContext('2d');
	if (!ctx) return;

	// Clear canvas with transparent background
	ctx.clearRect(0, 0, canvas.width, canvas.height);

	// Draw pixels
	hat.pixels.forEach((pixel) => {
		ctx.fillStyle = pixel.color;
		ctx.fillRect(pixel.x * pixelSize, pixel.y * pixelSize, pixelSize, pixelSize);
	});

	// Download
	canvas.toBlob((blob) => {
		if (!blob) return;
		const url = URL.createObjectURL(blob);
		const link = document.createElement('a');
		link.href = url;
		link.download = `${hat.name.replace(/\s+/g, '-').toLowerCase()}.png`;
		link.click();
		URL.revokeObjectURL(url);
	});
}

export function downloadClawdWithHat(
	clawdPixels: Pixel[],
	hatPixels: Pixel[],
	pixelSize: number = 20
) {
	const allPixels = [...clawdPixels, ...hatPixels];
	const maxX = Math.max(...allPixels.map((p) => p.x));
	const maxY = Math.max(...allPixels.map((p) => p.y));

	const canvas = document.createElement('canvas');
	canvas.width = (maxX + 1) * pixelSize;
	canvas.height = (maxY + 1) * pixelSize;
	const ctx = canvas.getContext('2d');
	if (!ctx) return;

	// Clear canvas with transparent background
	ctx.clearRect(0, 0, canvas.width, canvas.height);

	// Draw all pixels
	allPixels.forEach((pixel) => {
		ctx.fillStyle = pixel.color;
		ctx.fillRect(pixel.x * pixelSize, pixel.y * pixelSize, pixelSize, pixelSize);
	});

	// Download
	canvas.toBlob((blob) => {
		if (!blob) return;
		const url = URL.createObjectURL(blob);
		const link = document.createElement('a');
		link.href = url;
		link.download = 'clawd-with-hat.png';
		link.click();
		URL.revokeObjectURL(url);
	});
}

export function copyToClipboard(hat: Hat): Promise<void> {
	const text = JSON.stringify(hat, null, 2);
	return navigator.clipboard.writeText(text);
}
