# 🎩 Clawd Hatter

A comprehensive pixel-perfect hat design system for Clawd, your adorable 8-bit super buddy!

## Features

### 🎨 Interactive Hat Designer
- **Pixel Grid Editor**: Draw hats pixel-by-pixel with an intuitive grid interface
- **Color Palette**: 16 vibrant 8-bit colors plus transparency
- **Real-time Preview**: See your hat on Clawd instantly as you design
- **Drag to Draw**: Click and drag to paint multiple pixels at once

### 👒 Hat Gallery
- **8 Preset Hats**:
  - Top Hat (classic elegance)
  - Cozy Beanie (winter warmth)
  - Royal Crown (majestic flair)
  - Baseball Cap (sporty style)
  - Witch Hat (magical vibes)
  - Chef Hat (culinary expertise)
  - Party Hat (celebration time)
  - Santa Hat (holiday cheer)
- **Save Custom Designs**: Create and save unlimited hat designs
- **Local Storage**: Your creations persist between sessions

### 💾 Export & Share
- **JSON Export**: Download hat data as JSON for programmatic use
- **PNG Export**: Save hats as pixel-perfect PNG images
- **Copy to Clipboard**: Quickly share hat designs

### 📐 Technical Specifications

**Clawd's Dimensions:**
- Width: 32 pixels
- Height: 25 pixels
- Total body pixels: ~550 pixels
- Body color: `#d4967a` (peachy/salmon)
- Eyes: 2x2 black pixel blocks at (11,7) and (19,7)
- Features: Ears/arms on sides, legs at bottom

**Recommended Hat Dimensions:**
- Width: 32 pixels (matches Clawd's max width)
- Height: 10-12 pixels (proportional to body)
- Total pixels: 100-200 pixels for most designs
- Position: y=0 sits on top of head; use negative y values (-1, -2, etc.) for height
- Center position: x=16 (middle of Clawd's head)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5173` to start designing hats for Clawd!

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Architecture

### Components (`src/lib/components/`)
- **`Clawd.svelte`**: Renders Clawd character with optional hat
- **`PixelGrid.svelte`**: Interactive pixel editing grid
- **`ColorPalette.svelte`**: Color selection interface
- **`HatGallery.svelte`**: Displays preset and saved hats

### Stores (`src/lib/stores/`)
- **`hatStore.svelte.ts`**: Manages current hat design state (Svelte 5 runes)
- **`galleryStore.svelte.ts`**: Manages hat gallery and localStorage

### Types (`src/lib/types/`)
- **`hat.types.ts`**: TypeScript interfaces for hats and pixels

### Utilities (`src/lib/utils/`)
- **`hatExport.ts`**: Export functions (JSON, PNG, clipboard)

## Hat Design Tips

1. **Start Simple**: Begin with basic shapes (2-3 pixels tall)
2. **Use Contrast**: Choose colors that stand out against Clawd's peachy tone
3. **Stay Proportional**: Keep hats around 30-40% of Clawd's height
4. **Layer Wisely**: Build hats in layers (brim, body, top details)
5. **Test in Preview**: Always check how your hat looks on Clawd

## Example Hat JSON

```json
{
  "id": "my-custom-hat",
  "name": "My Awesome Hat",
  "width": 32,
  "height": 12,
  "pixels": [
    { "x": 14, "y": -2, "color": "#ff0000" },
    { "x": 15, "y": -2, "color": "#ff0000" },
    { "x": 16, "y": -2, "color": "#ff0000" },
    { "x": 17, "y": -2, "color": "#ff0000" },
    { "x": 13, "y": -1, "color": "#ff0000" },
    { "x": 14, "y": -1, "color": "#ff0000" },
    { "x": 17, "y": -1, "color": "#ff0000" },
    { "x": 18, "y": -1, "color": "#ff0000" }
  ],
  "createdAt": "2025-11-10T00:00:00.000Z"
}
```

## Technologies

- **SvelteKit**: Modern web framework with file-based routing
- **Svelte 5**: Latest Svelte with runes for reactive state
- **TypeScript**: Type-safe development
- **Tailwind CSS v4**: Utility-first styling
- **Vite**: Lightning-fast build tool

## License

MIT

---

Made with ❤️ for Clawd, the best 8-bit buddy ever!
