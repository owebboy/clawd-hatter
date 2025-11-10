<script lang="ts">
	import { onMount } from 'svelte';
	import Clawd from '$lib/components/Clawd.svelte';
	import PixelGrid from '$lib/components/PixelGrid.svelte';
	import ColorPalette from '$lib/components/ColorPalette.svelte';
	import HatGallery from '$lib/components/HatGallery.svelte';
	import { hatStore } from '$lib/stores/hatStore.svelte';
	import { galleryStore } from '$lib/stores/galleryStore.svelte';
	import { downloadAsJSON, downloadAsPNG, copyToClipboard } from '$lib/utils/hatExport';

	let showPresets = $state(true);
	let showSaved = $state(true);
	let notification = $state('');

	onMount(() => {
		galleryStore.loadFromStorage();
	});

	function handlePixelClick(x: number, y: number) {
		hatStore.setPixel(x, y, hatStore.currentColor);
	}

	function handleColorSelect(color: string) {
		hatStore.setColor(color);
	}

	function handleLoadHat(hat: any) {
		hatStore.loadHat(hat);
		showNotification(`Loaded: ${hat.name}`);
	}

	function handleSaveHat() {
		const hat = hatStore.exportHat();
		galleryStore.saveHat(hat);
		showNotification(`Saved: ${hat.name}`);
	}

	function handleDeleteHat(id: string) {
		galleryStore.deleteHat(id);
		showNotification('Hat deleted');
	}

	function handleClear() {
		hatStore.clear();
		showNotification('Canvas cleared');
	}

	function handleDownloadJSON() {
		const hat = hatStore.exportHat();
		downloadAsJSON(hat);
		showNotification('Downloaded as JSON');
	}

	function handleDownloadPNG() {
		const hat = hatStore.exportHat();
		downloadAsPNG(hat, 20);
		showNotification('Downloaded as PNG');
	}

	function handleCopyToClipboard() {
		const hat = hatStore.exportHat();
		copyToClipboard(hat).then(() => {
			showNotification('Copied to clipboard!');
		});
	}

	function showNotification(message: string) {
		notification = message;
		setTimeout(() => {
			notification = '';
		}, 2000);
	}
</script>

<div class="app-container">
	<header class="app-header">
		<h1 class="title">🎩 Clawd Hatter</h1>
		<p class="subtitle">Design pixel-perfect hats for Clawd, your 8-bit super buddy!</p>
	</header>

	<div class="main-content">
		<!-- Left Panel: Hat Designer -->
		<div class="panel designer-panel">
			<div class="panel-header">
				<h2 class="panel-title">Hat Designer</h2>
				<input
					type="text"
					class="hat-name-input"
					bind:value={hatStore.hatName}
					placeholder="Hat name..."
				/>
			</div>

			<div class="designer-content">
				<div class="grid-container">
					<PixelGrid
						width={hatStore.gridWidth}
						height={hatStore.gridHeight}
						pixels={hatStore.currentPixels}
						currentColor={hatStore.currentColor}
						onPixelClick={handlePixelClick}
					/>
				</div>

				<div class="designer-controls">
					<ColorPalette selectedColor={hatStore.currentColor} onColorSelect={handleColorSelect} />

					<div class="action-buttons">
						<button class="btn btn-primary" onclick={handleSaveHat}>
							<svg
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
							>
								<path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
								<path d="M17 21v-8H7v8M7 3v5h8" />
							</svg>
							Save Hat
						</button>

						<button class="btn btn-secondary" onclick={handleClear}>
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
							Clear
						</button>
					</div>

					<div class="export-section">
						<h3 class="export-title">Export</h3>
						<div class="export-buttons">
							<button class="btn btn-sm" onclick={handleDownloadJSON}>JSON</button>
							<button class="btn btn-sm" onclick={handleDownloadPNG}>PNG</button>
							<button class="btn btn-sm" onclick={handleCopyToClipboard}>Copy</button>
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- Center Panel: Live Preview -->
		<div class="panel preview-panel">
			<div class="panel-header">
				<h2 class="panel-title">Preview</h2>
			</div>
			<div class="preview-content">
				<div class="clawd-preview">
					<Clawd pixelSize={12} hat={hatStore.currentPixels} />
				</div>
				<p class="preview-hint">
					👆 This is how Clawd looks with your hat!
				</p>
			</div>
		</div>

		<!-- Right Panel: Hat Gallery -->
		<div class="panel gallery-panel">
			<div class="panel-header">
				<h2 class="panel-title">Hat Gallery</h2>
			</div>

			<div class="gallery-content">
				<!-- Preset Hats -->
				<div class="gallery-section">
					<button class="section-toggle" onclick={() => (showPresets = !showPresets)}>
						<span class="toggle-icon">{showPresets ? '▼' : '▶'}</span>
						<h3 class="section-title">Preset Hats ({galleryStore.presets.length})</h3>
					</button>
					{#if showPresets}
						<HatGallery hats={galleryStore.presets} onSelectHat={handleLoadHat} />
					{/if}
				</div>

				<!-- Saved Hats -->
				<div class="gallery-section">
					<button class="section-toggle" onclick={() => (showSaved = !showSaved)}>
						<span class="toggle-icon">{showSaved ? '▼' : '▶'}</span>
						<h3 class="section-title">My Hats ({galleryStore.saved.length})</h3>
					</button>
					{#if showSaved}
						{#if galleryStore.saved.length > 0}
							<HatGallery
								hats={galleryStore.saved}
								onSelectHat={handleLoadHat}
								onDeleteHat={handleDeleteHat}
								showDelete={true}
							/>
						{:else}
							<p class="empty-state">No saved hats yet. Create and save your first design!</p>
						{/if}
					{/if}
				</div>
			</div>
		</div>
	</div>

	<!-- Notification Toast -->
	{#if notification}
		<div class="notification">
			{notification}
		</div>
	{/if}
</div>

<style>
	.app-container {
		min-height: 100vh;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		padding: 2rem;
	}

	.app-header {
		text-align: center;
		margin-bottom: 2rem;
	}

	.title {
		font-size: 3rem;
		font-weight: 800;
		color: white;
		margin: 0;
		text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
	}

	.subtitle {
		font-size: 1.125rem;
		color: rgba(255, 255, 255, 0.9);
		margin: 0.5rem 0 0;
	}

	.main-content {
		display: grid;
		grid-template-columns: 1fr 400px 1fr;
		gap: 1.5rem;
		max-width: 1800px;
		margin: 0 auto;
	}

	@media (max-width: 1400px) {
		.main-content {
			grid-template-columns: 1fr;
		}
	}

	.panel {
		background: white;
		border-radius: 12px;
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
		overflow: hidden;
	}

	.panel-header {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: white;
		padding: 1.5rem;
	}

	.panel-title {
		font-size: 1.5rem;
		font-weight: 700;
		margin: 0;
	}

	.hat-name-input {
		width: 100%;
		margin-top: 0.75rem;
		padding: 0.5rem;
		border: 2px solid rgba(255, 255, 255, 0.3);
		border-radius: 6px;
		background: rgba(255, 255, 255, 0.2);
		color: white;
		font-size: 1rem;
	}

	.hat-name-input::placeholder {
		color: rgba(255, 255, 255, 0.7);
	}

	.designer-content {
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.grid-container {
		display: flex;
		justify-content: center;
	}

	.designer-controls {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.action-buttons {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.75rem;
	}

	.btn {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		padding: 0.75rem 1rem;
		border: none;
		border-radius: 8px;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.2s;
	}

	.btn-primary {
		background: #3b82f6;
		color: white;
	}

	.btn-primary:hover {
		background: #2563eb;
		transform: translateY(-1px);
		box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
	}

	.btn-secondary {
		background: #ef4444;
		color: white;
	}

	.btn-secondary:hover {
		background: #dc2626;
		transform: translateY(-1px);
		box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4);
	}

	.export-section {
		padding-top: 1rem;
		border-top: 2px solid #e5e7eb;
	}

	.export-title {
		font-size: 0.875rem;
		font-weight: 700;
		color: #374151;
		margin: 0 0 0.5rem;
	}

	.export-buttons {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.5rem;
	}

	.btn-sm {
		padding: 0.5rem;
		background: #6b7280;
		color: white;
		font-size: 0.875rem;
	}

	.btn-sm:hover {
		background: #4b5563;
	}

	.preview-panel {
		display: flex;
		flex-direction: column;
	}

	.preview-content {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 3rem 1.5rem;
		gap: 2rem;
	}

	.clawd-preview {
		padding: 2rem;
		background: #f9fafb;
		border-radius: 12px;
		border: 3px dashed #d1d5db;
	}

	.preview-hint {
		font-size: 1rem;
		color: #6b7280;
		text-align: center;
		margin: 0;
	}

	.gallery-content {
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		max-height: 800px;
		overflow-y: auto;
	}

	.gallery-section {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.section-toggle {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		background: none;
		border: none;
		padding: 0;
		cursor: pointer;
		text-align: left;
	}

	.toggle-icon {
		font-size: 0.875rem;
		color: #6b7280;
	}

	.section-title {
		font-size: 1rem;
		font-weight: 700;
		color: #374151;
		margin: 0;
	}

	.empty-state {
		padding: 2rem;
		text-align: center;
		color: #9ca3af;
		font-size: 0.875rem;
		background: #f9fafb;
		border-radius: 8px;
		border: 2px dashed #e5e7eb;
	}

	.notification {
		position: fixed;
		bottom: 2rem;
		right: 2rem;
		background: #1f2937;
		color: white;
		padding: 1rem 1.5rem;
		border-radius: 8px;
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
		animation: slideIn 0.3s ease-out;
		z-index: 1000;
	}

	@keyframes slideIn {
		from {
			transform: translateX(100%);
			opacity: 0;
		}
		to {
			transform: translateX(0);
			opacity: 1;
		}
	}
</style>
