<script lang="ts">
	import type { Pixel } from '$lib/types/hat.types';

	interface Props {
		pixelSize?: number;
		hat?: Pixel[];
	}

	let { pixelSize = 20, hat = [] }: Props = $props();

	// Clawd's full 32x25 pixel art structure
	const clawdGrid = [
		[0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],
		[0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],
		[0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],
		[0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],
		[0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],
		[0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],
		[1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1],
		[1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1],
		[1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1],
		[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
		[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
		[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
		[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
		[0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],
		[0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],
		[0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],
		[0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],
		[0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],
		[0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],
		[0,0,0,1,1,1,0,0,0,1,1,1,0,0,0,0,0,0,0,0,1,1,1,0,0,0,1,1,1,0,0,0],
		[0,0,0,1,1,1,0,0,0,1,1,1,0,0,0,0,0,0,0,0,1,1,1,0,0,0,1,1,1,0,0,0],
		[0,0,0,1,1,1,0,0,0,1,1,1,0,0,0,0,0,0,0,0,1,1,1,0,0,0,1,1,1,0,0,0],
		[0,0,0,1,1,1,0,0,0,1,1,1,0,0,0,0,0,0,0,0,1,1,1,0,0,0,1,1,1,0,0,0],
		[0,0,0,1,1,1,0,0,0,1,1,1,0,0,0,0,0,0,0,0,1,1,1,0,0,0,1,1,1,0,0,0],
		[0,0,0,1,1,1,0,0,0,1,1,1,0,0,0,0,0,0,0,0,1,1,1,0,0,0,1,1,1,0,0,0],
	];

	const clawdColors = ['transparent', '#d4967a'];

	// Convert grid to pixels
	const clawdPixels: Pixel[] = [];
	clawdGrid.forEach((row, rowIdx) => {
		row.forEach((colorIdx, colIdx) => {
			if (colorIdx > 0) {
				clawdPixels.push({
					x: colIdx,
					y: rowIdx,
					color: clawdColors[colorIdx]
				});
			}
		});
	});

	// Add eyes (2x2 black pixels at strategic positions on the face)
	// Left eye
	clawdPixels.push(
		{ x: 11, y: 7, color: '#000000' },
		{ x: 12, y: 7, color: '#000000' },
		{ x: 11, y: 8, color: '#000000' },
		{ x: 12, y: 8, color: '#000000' }
	);
	// Right eye
	clawdPixels.push(
		{ x: 19, y: 7, color: '#000000' },
		{ x: 20, y: 7, color: '#000000' },
		{ x: 19, y: 8, color: '#000000' },
		{ x: 20, y: 8, color: '#000000' }
	);

	// Calculate canvas size
	const hatPixels = hat.length > 0 ? hat : [];
	const allPixels = [...clawdPixels, ...hatPixels];
	const maxX = Math.max(...allPixels.map((p) => p.x), 31);
	const maxY = Math.max(...allPixels.map((p) => p.y), 24);
	const canvasWidth = (maxX + 2) * pixelSize;
	const canvasHeight = (maxY + 2) * pixelSize;

	// Combine pixels - hat on top of Clawd
	const allPixelsMap = new Map<string, Pixel>();

	// Add Clawd first
	clawdPixels.forEach((pixel) => {
		allPixelsMap.set(`${pixel.x},${pixel.y}`, pixel);
	});

	// Add hat pixels (overwrites if same position)
	hatPixels.forEach((pixel) => {
		allPixelsMap.set(`${pixel.x},${pixel.y}`, pixel);
	});

	const displayPixels = Array.from(allPixelsMap.values());
</script>

<div class="clawd-container" style="width: {canvasWidth}px; height: {canvasHeight}px;">
	<svg width={canvasWidth} height={canvasHeight} class="pixel-art">
		{#each displayPixels as pixel}
			<rect
				x={pixel.x * pixelSize}
				y={pixel.y * pixelSize}
				width={pixelSize}
				height={pixelSize}
				fill={pixel.color}
				class="pixel"
			/>
		{/each}
	</svg>
</div>

<style>
	.clawd-container {
		display: inline-block;
		image-rendering: pixelated;
		image-rendering: -moz-crisp-edges;
		image-rendering: crisp-edges;
	}

	.pixel-art {
		display: block;
		shape-rendering: crispEdges;
	}

	.pixel {
		shape-rendering: crispEdges;
	}
</style>
