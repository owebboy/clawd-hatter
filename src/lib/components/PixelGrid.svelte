<script lang="ts">
	import type { Pixel } from '$lib/types/hat.types';

	interface Props {
		width: number;
		height: number;
		pixels: Pixel[];
		pixelSize?: number;
		currentColor: string;
		onPixelClick?: (x: number, y: number) => void;
		showGrid?: boolean;
	}

	let {
		width,
		height,
		pixels,
		pixelSize = 15,
		currentColor,
		onPixelClick,
		showGrid = true
	}: Props = $props();

	let isDrawing = $state(false);
	let lastPixel = $state<{ x: number; y: number } | null>(null);

	// Create a map for quick pixel lookup
	const pixelMap = $derived(
		new Map(pixels.map((p) => [`${p.x},${p.y}`, p.color]))
	);

	function handleMouseDown(x: number, y: number) {
		isDrawing = true;
		lastPixel = { x, y };
		onPixelClick?.(x, y);
	}

	function handleMouseEnter(x: number, y: number) {
		if (isDrawing && (lastPixel?.x !== x || lastPixel?.y !== y)) {
			lastPixel = { x, y };
			onPixelClick?.(x, y);
		}
	}

	function handleMouseUp() {
		isDrawing = false;
		lastPixel = null;
	}

	function getPixelColor(x: number, y: number): string {
		return pixelMap.get(`${x},${y}`) || 'transparent';
	}
</script>

<svelte:window onmouseup={handleMouseUp} />

<div class="pixel-grid-container">
	<svg
		width={width * pixelSize}
		height={height * pixelSize}
		class="pixel-grid"
		class:show-grid={showGrid}
	>
		<!-- Background grid -->
		{#if showGrid}
			<defs>
				<pattern id="grid" width={pixelSize} height={pixelSize} patternUnits="userSpaceOnUse">
					<rect width={pixelSize} height={pixelSize} fill="none" stroke="#e5e7eb" stroke-width="1" />
				</pattern>
			</defs>
			<rect width={width * pixelSize} height={height * pixelSize} fill="url(#grid)" />
		{/if}

		<!-- Pixels -->
		{#each Array(height) as _, y}
			{#each Array(width) as _, x}
				{@const fillColor = getPixelColor(x, y)}
				<rect
					x={x * pixelSize}
					y={y * pixelSize}
					width={pixelSize}
					height={pixelSize}
					fill={fillColor}
					class="grid-cell"
					class:empty={fillColor === 'transparent'}
					role="button"
					tabindex="0"
					onmousedown={() => handleMouseDown(x, y)}
					onmouseenter={() => handleMouseEnter(x, y)}
					onkeydown={(e) => {
						if (e.key === 'Enter' || e.key === ' ') {
							onPixelClick?.(x, y);
						}
					}}
				/>
			{/each}
		{/each}
	</svg>
</div>

<style>
	.pixel-grid-container {
		display: inline-block;
		border: 2px solid #374151;
		border-radius: 8px;
		overflow: hidden;
		background: white;
	}

	.pixel-grid {
		display: block;
		image-rendering: pixelated;
		image-rendering: -moz-crisp-edges;
		image-rendering: crisp-edges;
	}

	.grid-cell {
		cursor: crosshair;
		shape-rendering: crispEdges;
		transition: opacity 0.1s;
	}

	.grid-cell:hover {
		opacity: 0.8;
	}

	.grid-cell:focus {
		outline: 2px solid #3b82f6;
		outline-offset: -2px;
	}

	.grid-cell.empty {
		fill: #f9fafb;
	}
</style>
