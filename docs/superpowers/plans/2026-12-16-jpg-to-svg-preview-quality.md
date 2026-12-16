# JPG to SVG — Preview Panel & Quality Upgrade

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a live before/after preview panel to `/jpg-to-svg` and upgrade the trace quality to 2× supersample + median filter (matching `png-to-svg`).

**Architecture:** Three files touched — the converter gets a quality pipeline upgrade, a new preview component is adapted from `PngToSvgPreview`, and the config wires it in via `previewPanel`. The page file needs no changes; `ToolShell` picks up `previewPanel` automatically.

**Tech Stack:** TypeScript, React, `imagetracerjs`, `OffscreenCanvas`, reused exports from `lib/converters/png-to-svg-convert.ts` (`medianFilter3x3`, `normalizeSupersampledSvg`, `scaledSize`, `PREVIEW_MAX_EDGE`, `optimizeSvg`), Vitest.

---

## File map

| File | Action |
|------|--------|
| `lib/converters/jpg-to-svg.ts` | Modify — upgrade pipeline |
| `lib/converters/__tests__/jpg-to-svg.test.ts` | Modify — extend mocks + add tests |
| `components/jpg-to-svg/JpgToSvgPreview.tsx` | Create — preview component |
| `content/tools/jpg-to-svg.ts` | Modify — add `previewPanel` |

---

## Task 1: Upgrade converter pipeline

**Files:**
- Modify: `lib/converters/jpg-to-svg.ts`
- Modify: `lib/converters/__tests__/jpg-to-svg.test.ts`

### Background

The current pipeline traces at 1× natural size with `qtres:1` and no smoothing. The upgrade:
- draws to a canvas at **2× natural size** (or 2× capped-by-`previewMaxEdge`)
- applies `medianFilter3x3` after `binarizeImageData`
- uses `qtres:2` and `linefilter:true` in imagetracerjs
- calls `normalizeSupersampledSvg` to fix the viewBox back to natural dimensions
- accepts `previewMaxEdge` from `opts` to cap canvas size for fast preview traces

All new functions are imported from `./png-to-svg-convert` (already exported there).

- [ ] **Step 1: Extend the png-to-svg-convert mock with the new functions**

Open `lib/converters/__tests__/jpg-to-svg.test.ts`.

Replace:

```typescript
// Mock optimizeSvg (svgo may not load in node)
vi.mock('../png-to-svg-convert', () => ({
  optimizeSvg: vi.fn().mockImplementation((svg: string) => Promise.resolve(svg)),
}))
```

With:

```typescript
vi.mock('../png-to-svg-convert', () => ({
  optimizeSvg: vi.fn().mockImplementation((svg: string) => Promise.resolve(svg)),
  medianFilter3x3: vi.fn().mockImplementation((imageData: ImageData) => imageData),
  normalizeSupersampledSvg: vi.fn().mockImplementation((svg: string) => svg),
  scaledSize: vi.fn().mockImplementation((w: number, h: number) => ({ width: w, height: h })),
}))
```

- [ ] **Step 2: Add two failing tests that assert the new pipeline steps are called**

Add these inside the `describe('jpgToSvgConvert', ...)` block, after the existing four tests:

```typescript
  it('calls medianFilter3x3 during conversion', async () => {
    const { medianFilter3x3 } = await import('../png-to-svg-convert')
    const files = [new File(['fake'], 'logo.jpg', { type: 'image/jpeg' })]
    await jpgToSvgConvert(files, { threshold: 128, pathomit: 8 })
    expect(vi.mocked(medianFilter3x3)).toHaveBeenCalledOnce()
  })

  it('calls normalizeSupersampledSvg during conversion', async () => {
    const { normalizeSupersampledSvg } = await import('../png-to-svg-convert')
    const files = [new File(['fake'], 'logo.jpg', { type: 'image/jpeg' })]
    await jpgToSvgConvert(files, { threshold: 128, pathomit: 8 })
    expect(vi.mocked(normalizeSupersampledSvg)).toHaveBeenCalledOnce()
  })
```

- [ ] **Step 3: Run tests to verify the two new ones fail**

```bash
npx vitest run lib/converters/__tests__/jpg-to-svg.test.ts
```

Expected: 10 tests total, 2 failing — `calls medianFilter3x3` and `calls normalizeSupersampledSvg`.

- [ ] **Step 4: Upgrade the converter**

Replace the full content of `lib/converters/jpg-to-svg.ts` with:

```typescript
// eslint-disable-next-line @typescript-eslint/no-explicit-any
declare module 'imagetracerjs'

import type { ConversionResult, ToolOptions } from '@/lib/types'
import { medianFilter3x3, normalizeSupersampledSvg, optimizeSvg, scaledSize } from './png-to-svg-convert'

export function binarizeImageData(imageData: ImageData, threshold: number): ImageData {
  const { data } = imageData
  for (let i = 0; i < data.length; i += 4) {
    const lum = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2])
    if (lum < threshold) {
      data[i] = 0
      data[i + 1] = 0
      data[i + 2] = 0
      data[i + 3] = 255
    } else {
      data[i + 3] = 0
    }
  }
  return imageData
}

async function traceFile(
  file: File,
  threshold: number,
  pathomit: number,
  previewMaxEdge?: number,
): Promise<File> {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const ImageTracer = (await import('imagetracerjs')).default

  const bitmap = await createImageBitmap(file)
  const base = scaledSize(bitmap.width, bitmap.height, previewMaxEdge)
  const width = base.width * 2
  const height = base.height * 2

  const canvas = new OffscreenCanvas(width, height)
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(bitmap, 0, 0, width, height)
  bitmap.close()

  const imageData = ctx.getImageData(0, 0, width, height)
  binarizeImageData(imageData, threshold)
  medianFilter3x3(imageData)

  let svgStr: string = ImageTracer.imagedataToSVG(imageData, {
    numberofcolors: 2,
    colorsampling: 0,
    ltres: 1,
    qtres: 2,
    pathomit,
    scale: 1,
    strokewidth: 1,
    linefilter: true,
  })

  svgStr = normalizeSupersampledSvg(svgStr, base.width, base.height, width, height)
  svgStr = await optimizeSvg(svgStr)

  const name = file.name.replace(/\.(jpe?g|png|webp)$/i, '.svg')
  return new File([svgStr], name, { type: 'image/svg+xml' })
}

export async function jpgToSvgConvert(
  files: File[],
  opts: ToolOptions,
  onProgress?: (fileIndex: number, pct: number) => void,
  onResult?: (fileIndex: number, result: ConversionResult) => void,
): Promise<ConversionResult[]> {
  const threshold = typeof opts.threshold === 'number' ? opts.threshold : 128
  const pathomit = typeof opts.pathomit === 'number' ? opts.pathomit : 8
  const previewMaxEdge = typeof opts.previewMaxEdge === 'number' ? opts.previewMaxEdge : undefined
  const results: ConversionResult[] = []

  for (let i = 0; i < files.length; i++) {
    onProgress?.(i, 10)
    try {
      onProgress?.(i, 40)
      const out = await traceFile(files[i], threshold, pathomit, previewMaxEdge)
      onProgress?.(i, 100)
      results.push(out)
      onResult?.(i, out)
    } catch (err) {
      onProgress?.(i, 100)
      const error = err instanceof Error ? err : new Error(String(err))
      results.push(error)
      onResult?.(i, error)
    }
  }

  return results
}
```

- [ ] **Step 5: Run all tests — expect 12/12 passing**

```bash
npx vitest run lib/converters/__tests__/jpg-to-svg.test.ts
```

Expected: 12 tests passing, 0 failing.

- [ ] **Step 6: Commit**

```bash
git add lib/converters/jpg-to-svg.ts lib/converters/__tests__/jpg-to-svg.test.ts
git commit -m "feat(jpg-to-svg): upgrade to 2× supersample + median filter pipeline"
```

---

## Task 2: Create JpgToSvgPreview component

**Files:**
- Create: `components/jpg-to-svg/JpgToSvgPreview.tsx`

### Background

Adapted from `components/png-to-svg/png-to-svg-preview.tsx`. The only differences:
- imports `jpgToSvgConvert` instead of `pngToSvgConvert`
- `optionsKey` watches only `threshold` and `pathomit` (not the png-to-svg options)
- re-trace call uses `jpgToSvgConvert`

No unit tests for this component (pure UI, identical logic to the already-tested `PngToSvgPreview`). Testing is done manually via dev server.

- [ ] **Step 1: Create the directory**

```bash
mkdir -p components/jpg-to-svg
```

- [ ] **Step 2: Create the component file**

Create `components/jpg-to-svg/JpgToSvgPreview.tsx` with this content:

```tsx
'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ZoomIn, ZoomOut } from 'lucide-react'
import { PREVIEW_MAX_EDGE } from '@/lib/converters/png-to-svg-convert'
import { jpgToSvgConvert } from '@/lib/converters/jpg-to-svg'
import { cn } from '@/lib/utils/cn'

const CHECKERBOARD = {
  backgroundImage:
    'linear-gradient(45deg, rgba(120,113,108,.22) 25%, transparent 25%), linear-gradient(-45deg, rgba(120,113,108,.22) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(120,113,108,.22) 75%), linear-gradient(-45deg, transparent 75%, rgba(120,113,108,.22) 75%)',
  backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0',
  backgroundSize: '20px 20px',
} as const

function useObjectUrl(file: File | null): string | null {
  const [url, setUrl] = useState<string | null>(null)
  useEffect(() => {
    if (!file) {
      setUrl(null)
      return
    }
    const next = URL.createObjectURL(file)
    setUrl(next)
    return () => URL.revokeObjectURL(next)
  }, [file])
  return url
}

function ZoomToolbar({
  zoom,
  onZoom,
  onFit,
}: {
  zoom: number
  onZoom: (next: number) => void
  onFit: () => void
}) {
  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        aria-label="Zoom out"
        onClick={() => onZoom(Math.max(1, Math.round((zoom / 1.25) * 100) / 100))}
        disabled={zoom <= 1}
        className="rounded-md border border-border p-1.5 text-fg hover:bg-bg-muted disabled:opacity-40"
      >
        <ZoomOut className="h-4 w-4" />
      </button>
      <span className="min-w-12 text-center text-xs tabular-nums text-fg-muted">
        {Math.round(zoom * 100)}%
      </span>
      <button
        type="button"
        aria-label="Zoom in"
        onClick={() => onZoom(Math.min(8, Math.round(zoom * 1.25 * 100) / 100))}
        disabled={zoom >= 8}
        className="rounded-md border border-border p-1.5 text-fg hover:bg-bg-muted disabled:opacity-40"
      >
        <ZoomIn className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={onFit}
        className={cn(
          'rounded-md border px-2 py-1 text-xs font-medium',
          zoom === 1
            ? 'border-primary bg-primary text-primary-fg'
            : 'border-border text-fg hover:bg-bg-muted',
        )}
      >
        Fit
      </button>
    </div>
  )
}

interface Props {
  files: File[]
  results: (File | null)[]
  options: Record<string, unknown>
}

function optionsKey(options: Record<string, unknown>): string {
  return [options.threshold, options.pathomit].join('|')
}

export function JpgToSvgPreview({ files, results, options }: Props) {
  const [selected, setSelected] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [divider, setDivider] = useState(50)
  const [draft, setDraft] = useState<File | null>(null)
  const [draftStatus, setDraftStatus] = useState<'idle' | 'updating' | 'error'>('idle')
  const containerRef = useRef<HTMLDivElement>(null)
  const dividerDragging = useRef(false)
  const panDragging = useRef(false)
  const panStart = useRef({ clientX: 0, clientY: 0, panX: 0, panY: 0 })
  const traceGen = useRef(0)

  const safeIndex = Math.min(selected, Math.max(0, files.length - 1))
  const source = files[safeIndex] ?? null
  const result = results[safeIndex] ?? null
  const displaySvg = result ?? draft
  const sourceUrl = useObjectUrl(source)
  const svgUrl = useObjectUrl(displaySvg)
  const isDraft = !result && !!draft
  const filterKey = optionsKey(options)

  useEffect(() => {
    if (!source || result) return
    const gen = ++traceGen.current
    setDraftStatus('updating')
    const timer = window.setTimeout(() => {
      void jpgToSvgConvert([source], { ...options, previewMaxEdge: PREVIEW_MAX_EDGE }).then((out) => {
        if (gen !== traceGen.current) return
        const file = out[0]
        if (file instanceof File) {
          setDraft(file)
          setDraftStatus('idle')
        } else {
          setDraftStatus('error')
        }
      }).catch(() => {
        if (gen !== traceGen.current) return
        setDraftStatus('error')
      })
    }, 300)
    return () => {
      window.clearTimeout(timer)
      traceGen.current += 1
    }
  }, [source, result, filterKey, options])

  useEffect(() => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
    setDivider(50)
    setDraft(null)
  }, [source])

  const fit = () => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }

  const updateDivider = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setDivider(Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100)))
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15
      setZoom((z) => Math.max(1, Math.min(8, z * factor)))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [sourceUrl])

  if (!source || !sourceUrl) return null

  const imgStyle = {
    transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
    transformOrigin: 'center center',
  } as const

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium text-fg">
          {result ? 'Original vs SVG' : isDraft ? 'Original vs preview' : 'Preview'}
          {draftStatus === 'updating' && (
            <span className="ml-2 text-xs font-normal text-fg-muted">Updating preview…</span>
          )}
        </p>
        <ZoomToolbar zoom={zoom} onZoom={setZoom} onFit={fit} />
      </div>

      {files.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {files.map((file, i) => (
            <button
              key={`${file.name}-${i}`}
              type="button"
              onClick={() => setSelected(i)}
              className={cn(
                'shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium',
                i === safeIndex
                  ? 'border-primary bg-primary/10 text-fg'
                  : 'border-border text-fg-muted hover:text-fg',
              )}
            >
              {file.name}
            </button>
          ))}
        </div>
      )}

      <div
        ref={containerRef}
        className="relative h-80 overflow-hidden rounded-lg border border-border"
        style={CHECKERBOARD}
      >
        {displaySvg && svgUrl ? (
          <>
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - divider}% 0 0)` }}>
              <img
                src={sourceUrl}
                alt="Original image"
                className="h-full w-full object-contain"
                style={imgStyle}
                draggable={false}
              />
            </div>
            <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${divider}%)` }}>
              <img
                src={svgUrl}
                alt="Traced SVG"
                className="h-full w-full object-contain"
                style={imgStyle}
                draggable={false}
              />
            </div>
            <div
              role="slider"
              aria-label="Comparison slider"
              aria-valuenow={Math.round(divider)}
              tabIndex={0}
              className="absolute inset-y-0 z-20 flex w-8 -translate-x-1/2 cursor-col-resize items-center justify-center"
              style={{ left: `${divider}%` }}
              onPointerDown={(e) => {
                dividerDragging.current = true
                ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
                updateDivider(e.clientX)
              }}
              onPointerMove={(e) => {
                if (dividerDragging.current) updateDivider(e.clientX)
              }}
              onPointerUp={() => {
                dividerDragging.current = false
              }}
            >
              <div className="h-full w-0.5 bg-white/80 shadow-sm" />
              <div className="absolute flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-bold text-fg shadow-md">
                ⇔
              </div>
            </div>
            {zoom > 1 && (
              <div
                className="absolute inset-0 z-10 cursor-grab touch-none active:cursor-grabbing"
                onPointerDown={(e) => {
                  if ((e.target as HTMLElement).closest('[role="slider"]')) return
                  panDragging.current = true
                  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
                  panStart.current = { clientX: e.clientX, clientY: e.clientY, panX: pan.x, panY: pan.y }
                }}
                onPointerMove={(e) => {
                  if (!panDragging.current) return
                  setPan({
                    x: panStart.current.panX + (e.clientX - panStart.current.clientX),
                    y: panStart.current.panY + (e.clientY - panStart.current.clientY),
                  })
                }}
                onPointerUp={() => {
                  panDragging.current = false
                }}
              />
            )}
            <span className="pointer-events-none absolute left-2 top-2 z-30 rounded bg-black/60 px-2 py-0.5 text-xs text-white">
              Original
            </span>
            <span className="pointer-events-none absolute right-2 top-2 z-30 rounded bg-black/60 px-2 py-0.5 text-xs text-white">
              {result ? 'SVG' : 'Preview'}
            </span>
            {isDraft && (
              <span className="pointer-events-none absolute bottom-2 left-2 right-2 z-30 rounded bg-black/70 px-2 py-1 text-center text-xs text-white">
                Draft preview — click Convert below to save
              </span>
            )}
          </>
        ) : (
          <>
            <img
              src={sourceUrl}
              alt="Original image"
              className={cn('h-full w-full object-contain', zoom > 1 && 'cursor-grab active:cursor-grabbing')}
              style={imgStyle}
              draggable={false}
              onPointerDown={(e) => {
                if (zoom <= 1) return
                panDragging.current = true
                ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
                panStart.current = { clientX: e.clientX, clientY: e.clientY, panX: pan.x, panY: pan.y }
              }}
              onPointerMove={(e) => {
                if (!panDragging.current) return
                setPan({
                  x: panStart.current.panX + (e.clientX - panStart.current.clientX),
                  y: panStart.current.panY + (e.clientY - panStart.current.clientY),
                })
              }}
              onPointerUp={() => {
                panDragging.current = false
              }}
            />
            <span className="pointer-events-none absolute left-2 top-2 rounded bg-black/60 px-2 py-0.5 text-xs text-white">
              Original
            </span>
            <span className="pointer-events-none absolute bottom-2 left-2 right-2 rounded bg-black/70 px-2 py-1 text-center text-xs text-white">
              {draftStatus === 'updating'
                ? 'Tracing a draft preview…'
                : draftStatus === 'error'
                  ? 'Preview failed — try Convert below'
                  : 'Click Convert below to save the SVG'}
            </span>
          </>
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Check TypeScript compiles cleanly**

```bash
npx tsc --noEmit 2>&1 | grep -i "jpg-to-svg"
```

Expected: no output (no errors in the new file).

- [ ] **Step 4: Commit**

```bash
git add components/jpg-to-svg/JpgToSvgPreview.tsx
git commit -m "feat(jpg-to-svg): add JpgToSvgPreview before/after panel"
```

---

## Task 3: Wire previewPanel into config

**Files:**
- Modify: `content/tools/jpg-to-svg.ts`

- [ ] **Step 1: Add the import and previewPanel field**

In `content/tools/jpg-to-svg.ts`, add an import at the top:

```typescript
import { JpgToSvgPreview } from '@/components/jpg-to-svg/JpgToSvgPreview'
```

Then add `previewPanel` to the config object, immediately before `enablePresets`:

```typescript
  previewPanel: JpgToSvgPreview,

  enablePresets: true,
```

The full top of the file should look like:

```typescript
import { JpgToSvgPreview } from '@/components/jpg-to-svg/JpgToSvgPreview'
import { jpgToSvgConvert } from '@/lib/converters/jpg-to-svg'
import type { ToolConfig } from '@/lib/types'

export const config: ToolConfig = {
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

  previewPanel: JpgToSvgPreview,

  enablePresets: true,
  // ...rest unchanged
```

- [ ] **Step 2: Verify TypeScript compiles cleanly**

```bash
npx tsc --noEmit 2>&1 | grep -i "jpg-to-svg"
```

Expected: no output.

- [ ] **Step 3: Run the full test suite to confirm nothing regressed**

```bash
npx vitest run
```

Expected: all tests passing.

- [ ] **Step 4: Commit**

```bash
git add content/tools/jpg-to-svg.ts
git commit -m "feat(jpg-to-svg): wire previewPanel into tool config"
```
