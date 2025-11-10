<script lang="ts">
	import type { Pixel } from '$lib/types/hat.types';

	interface Props {
		pixelSize?: number;
		hat?: Pixel[];
	}

	let { pixelSize = 20, hat = [] }: Props = $props();

	// Clawd's exact pixel art structure from user's code
	const clawdGrid = [
		[0, 0, 0, 1, 1, 0, 0, 0], // ears
		[0, 0, 1, 1, 1, 1, 0, 0], // head
		[0, 0, 1, 2, 1, 2, 0, 0], // eyes
		[0, 0, 1, 1, 1, 1, 0, 0], // head
		[0, 0, 1, 1, 1, 1, 0, 0], // body
		[0, 0, 1, 1, 1, 1, 0, 0], // body
		[0, 0, 1, 0, 0, 1, 0, 0] // legs
	];

	const clawdColors = ['transparent', '#d4967a', '#000'];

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

	// Calculate canvas size
	const hatPixels = hat.length > 0 ? hat : [];
	const allPixels = [...clawdPixels, ...hatPixels];
	const maxX = Math.max(...allPixels.map((p) => p.x), 6);
	const maxY = Math.max(...allPixels.map((p) => p.y), 6);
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
