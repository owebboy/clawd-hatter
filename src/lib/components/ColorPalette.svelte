<script lang="ts">
	import { HAT_COLORS } from '$lib/types/hat.types';

	interface Props {
		selectedColor: string;
		onColorSelect: (color: string) => void;
	}

	let { selectedColor, onColorSelect }: Props = $props();

	const colors = ['transparent', ...HAT_COLORS];
</script>

<div class="color-palette">
	<div class="palette-header">
		<h3 class="text-sm font-semibold text-gray-700">Color Palette</h3>
	</div>
	<div class="color-grid">
		{#each colors as color}
			<button
				class="color-swatch"
				class:selected={selectedColor === color}
				class:transparent={color === 'transparent'}
				style="background-color: {color === 'transparent' ? 'white' : color};"
				onclick={() => onColorSelect(color)}
				title={color}
				aria-label="Select color {color}"
			>
				{#if color === 'transparent'}
					<svg
						width="100%"
						height="100%"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<line x1="2" y1="2" x2="22" y2="22" />
					</svg>
				{/if}
				{#if selectedColor === color}
					<div class="selected-indicator"></div>
				{/if}
			</button>
		{/each}
	</div>
	<div class="current-color">
		<span class="text-xs text-gray-600">Current:</span>
		<div
			class="current-color-preview"
			class:transparent={selectedColor === 'transparent'}
			style="background-color: {selectedColor === 'transparent' ? 'white' : selectedColor};"
		>
			{#if selectedColor === 'transparent'}
				<svg
					width="100%"
					height="100%"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<line x1="2" y1="2" x2="22" y2="22" />
				</svg>
			{/if}
		</div>
		<span class="text-xs font-mono text-gray-700">{selectedColor}</span>
	</div>
</div>

<style>
	.color-palette {
		background: white;
		border: 2px solid #e5e7eb;
		border-radius: 8px;
		padding: 1rem;
	}

	.palette-header {
		margin-bottom: 0.75rem;
	}

	.color-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 0.5rem;
		margin-bottom: 1rem;
	}

	.color-swatch {
		width: 100%;
		aspect-ratio: 1;
		border: 2px solid #d1d5db;
		border-radius: 6px;
		cursor: pointer;
		position: relative;
		transition: all 0.2s;
		padding: 0;
	}

	.color-swatch:hover {
		transform: scale(1.1);
		border-color: #9ca3af;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
	}

	.color-swatch.selected {
		border-color: #3b82f6;
		border-width: 3px;
		box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
	}

	.color-swatch.transparent {
		background-image: linear-gradient(45deg, #e5e7eb 25%, transparent 25%),
			linear-gradient(-45deg, #e5e7eb 25%, transparent 25%),
			linear-gradient(45deg, transparent 75%, #e5e7eb 75%),
			linear-gradient(-45deg, transparent 75%, #e5e7eb 75%);
		background-size: 8px 8px;
		background-position:
			0 0,
			0 4px,
			4px -4px,
			-4px 0px;
	}

	.selected-indicator {
		position: absolute;
		inset: -3px;
		border-radius: 6px;
		pointer-events: none;
	}

	.current-color {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding-top: 0.75rem;
		border-top: 1px solid #e5e7eb;
	}

	.current-color-preview {
		width: 2rem;
		height: 2rem;
		border: 2px solid #d1d5db;
		border-radius: 4px;
	}

	.current-color-preview.transparent {
		background-image: linear-gradient(45deg, #e5e7eb 25%, transparent 25%),
			linear-gradient(-45deg, #e5e7eb 25%, transparent 25%),
			linear-gradient(45deg, transparent 75%, #e5e7eb 75%),
			linear-gradient(-45deg, transparent 75%, #e5e7eb 75%);
		background-size: 8px 8px;
		background-position:
			0 0,
			0 4px,
			4px -4px,
			-4px 0px;
	}
</style>
