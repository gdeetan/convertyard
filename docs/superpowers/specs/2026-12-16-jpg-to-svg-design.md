# JPG to SVG Converter — Design Spec

**Date:** 2026-12-16  
**Slug:** `jpg-to-svg`  
**URL:** `convertyard.com/jpg-to-svg`

---

## Overview

A new ConvertYard tool that accepts JPG, PNG, and WebP images and traces them into single-color SVG vector files. Targeted at logos, icons, line art, QR codes, and laser-cutter/Glowforge use cases. Intentionally simpler than the existing `png-to-svg` tool (no color presets, no preview panel) — just threshold + path cleanup.

Vectorization library: `imagetracerjs` (already installed). No new dependencies.

---

## Architecture

Three new files:

```
lib/converters/jpg-to-svg.ts         # Pre-process + trace
content/tools/jpg-to-svg.ts          # ToolConfig (slug, options, FAQ, meta)
app/(tools)/jpg-to-svg/page.tsx      # Page with warning banner
```

Reuses from `png-to-svg-convert.ts` (already exported):
- `optimizeSvg()` — post-process SVG via svgo

No changes to existing files.

---

## Converter: `lib/converters/jpg-to-svg.ts`

### Signature

```typescript
export async function jpgToSvgConvert(
  files: File[],
  opts: ToolOptions,
  onProgress?: (fileIndex: number, pct: number) => void,
  onResult?: (fileIndex: number, result: ConversionResult) => void,
): Promise<ConversionResult[]>
```

### Per-file pipeline

1. `createImageBitmap(file)` — decodes JPG/PNG/WebP (browser-native, no WASM)
2. Draw to offscreen `<canvas>`
3. Read `ImageData` via `getImageData()`
4. Binarize: for each pixel, compute luminance = `0.299R + 0.587G + 0.114B`. If luminance < threshold → black (0,0,0,255); else → transparent (0,0,0,0).
5. Write binarized `ImageData` back to canvas → `canvas.toBlob('image/png')` → produce a `File`
6. Import `imagetracerjs` dynamically (lazy) → trace with `{ numberofcolors: 2, colorsampling: 0, ltres: 1, qtres: 1, pathomit, scale: 1, strokewidth: 1 }`
7. `optimizeSvg()` from `png-to-svg-convert.ts`
8. Return `new File([svgStr], name.replace(/\.(jpe?g|png|webp)$/i, '.svg'), { type: 'image/svg+xml' })`

### Progress reporting

- 10% after decode
- 40% before trace
- 100% after optimizeSvg

Errors caught per-file; pushed as `Error` objects so batch continues.

### Options consumed

| Name | Type | Range | Default | Purpose |
|------|------|-------|---------|---------|
| `threshold` | number | 0–255 | 128 | Luminance cutoff — pixels below this become black paths |
| `pathomit` | number | 1–20 | 8 | Min path area in px²; suppresses JPEG compression speckles |

---

## Content Config: `content/tools/jpg-to-svg.ts`

### ToolConfig

```typescript
{
  slug: 'jpg-to-svg',
  title: 'JPG to SVG Converter',
  subtitle: 'Trace logos and icons into scalable SVG paths. Works best on simple, high-contrast art.',
  bestFor: 'Best for converting logos, QR codes, and line art to scalable SVG for web, print, or laser cutting.',
  category: 'images',
  accepts: ['image/jpeg', 'image/png', 'image/webp'],
  acceptsExt: ['.jpg', '.jpeg', '.png', '.webp'],
  outputExt: '.svg',
  convertFn: (files, opts, onProgress, onResult) =>
    jpgToSvgConvert(files, opts, onProgress, onResult),
}
```

### Options

```typescript
options: [
  {
    type: 'slider',
    name: 'threshold',
    label: 'Threshold',
    min: 0,
    max: 255,
    step: 1,
    default: 128,
    hint: "Controls what counts as 'dark'. Lower = more paths traced; higher = only the darkest areas.",
  },
  {
    type: 'slider',
    name: 'pathomit',
    label: 'Remove specks',
    min: 1,
    max: 20,
    step: 1,
    default: 8,
    hint: 'Removes tiny isolated paths. Increase if output has noise from JPEG compression artifacts.',
  },
]
```

### FAQ entries (6)

1. **What is an SVG file?** — Scalable Vector Graphics; resolution-independent, edits as paths in any vector editor, tiny for simple shapes.
2. **What images work well?** — Logos, icons, line art, QR codes, scanned signatures, stamps with white backgrounds. High contrast = best results.
3. **Can I use this for a Glowforge or laser cutter?** — Yes. Laser cutters require SVG vector paths. This tool produces single-color traced paths suitable for laser engraving or cutting. Set threshold to separate the lines from the background.
4. **Why does my photo look bad as an SVG?** — Photos have millions of pixel-level tonal variations. The tracer maps these to thousands of tiny paths that don't scale well and produce huge files. This tool is not designed for photos.
5. **The output is single color. Can I get a colored SVG?** — Not in this tool. Single-color (black paths on transparent) is intentional for maximum compatibility with laser cutters, embroidery software, and vector editors. For multi-color tracing, use the PNG to SVG tool.
6. **Are my files uploaded to a server?** — No. All processing runs in your browser via JavaScript. Files never leave your device.

### Related tools

```typescript
relatedTools: ['png-to-svg', 'jpg-to-png', 'svg-to-png', 'favicon-generator'],
relatedArticles: [],
```

### Meta

```typescript
meta: {
  title: 'JPG to SVG Converter — ConvertYard',
  description:
    'Convert JPG, PNG, or WebP to SVG in your browser. Single-color vector tracing for logos, icons, and laser cutters. Batch 1,000+ files — no uploads, no account.',
}
```

---

## Page: `app/(tools)/jpg-to-svg/page.tsx`

Simple page. No `previewPanel`, no `interactivePanel`, no `reviewPanel`. Passes `config` to `<ToolShell>` with a `notice` prop.

### Warning banner (notice prop)

```
Best for logos and line art. Photos will produce poor results — thousands of tiny
paths that don't scale well. For clean results, use a high-contrast image with a
white or transparent background.
```

Styled with the existing `rounded-lg border border-border bg-bg-elevated px-4 py-3 text-sm text-fg-muted` classes (matches `png-to-svg` notice pattern).

---

## Out of scope (v2)

- Multi-color tracing (k-means layer separation → stack paths per color)
- Live preview panel
- Preset bar
- Color picker for trace color (currently hardcoded black)
