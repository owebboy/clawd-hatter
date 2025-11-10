<script lang="ts">
	import type { Hat } from '$lib/types/hat.types';
	import Clawd from './Clawd.svelte';

	interface Props {
		hats: Hat[];
		onSelectHat?: (hat: Hat) => void;
		onDeleteHat?: (id: string) => void;
		showDelete?: boolean;
	}

	let { hats, onSelectHat, onDeleteHat, showDelete = false }: Props = $props();
</script>

<div class="hat-gallery">
	<div class="gallery-grid">
		{#each hats as hat}
			<div class="hat-card">
				<button class="hat-preview" onclick={() => onSelectHat?.(hat)} title="Load {hat.name}">
					<Clawd pixelSize={15} hat={hat.pixels} />
				</button>
				<div class="hat-info">
					<span class="hat-name">{hat.name}</span>
					{#if showDelete && onDeleteHat}
						<button
							class="delete-btn"
							onclick={(e) => {
								e.stopPropagation();
								onDeleteHat(hat.id);
							}}
							title="Delete hat"
						>
							<svg
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
							>
								<path d="M3 6h18M8 6V4h8v2M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6" />
							</svg>
						</button>
					{/if}
				</div>
			</div>
		{/each}
	</div>
</div>

<style>
	.hat-gallery {
		background: white;
		border: 2px solid #e5e7eb;
		border-radius: 8px;
		padding: 1rem;
	}

	.gallery-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
		gap: 1rem;
	}

	.hat-card {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.hat-preview {
		background: #f9fafb;
		border: 2px solid #e5e7eb;
		border-radius: 8px;
		padding: 1rem;
		cursor: pointer;
		transition: all 0.2s;
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 120px;
	}

	.hat-preview:hover {
		border-color: #3b82f6;
		background: #eff6ff;
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
	}

	.hat-info {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.hat-name {
		font-size: 0.75rem;
		font-weight: 600;
		color: #374151;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.delete-btn {
		padding: 0.25rem;
		background: transparent;
		border: none;
		color: #ef4444;
		cursor: pointer;
		border-radius: 4px;
		transition: all 0.2s;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.delete-btn:hover {
		background: #fee2e2;
	}
</style>
