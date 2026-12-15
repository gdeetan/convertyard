'use client'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { imageCompress } from '@/lib/converters/image-compress'
import { libvipsConvert } from '@/lib/converters/libvips'
import { rawToPng } from '@/lib/converters/raw-convert'
import { svgConvert } from '@/lib/converters/svg-convert'
import { readFileBytes } from '@/lib/utils/materialize-file'
import type { ConversionResult, ToolOptions } from '@/lib/types'

type PreviewConvertFn = (file: File, options: ToolOptions) => Promise<ConversionResult[]>

interface Props {
  files: File[]
  results: (File | null)[]
  options: ToolOptions
  onResultEdit?: (index: number, newFile: File) => void
  onOptionChange?: (name: string, value: unknown) => void
}

interface SlotProps extends Props {
  convertFn: PreviewConvertFn
  afterLabel: string
  headerLabel: string
}

const MAX_PREVIEW = 3
const MIN_ZOOM = 1
const MAX_ZOOM = 8

function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`
  return `${bytes} B`
}

function pctSmaller(original: number, compressed: number): string {
  if (original === 0) return '0%'
  return `${Math.round((1 - compressed / original) * 100)}%`
}

function sizeDelta(original: number, compressed: number): { pct: string; word: 'smaller' | 'larger' | 'same' } {
  if (original === 0) return { pct: '0%', word: 'same' }
  const diff = Math.round((compressed / original - 1) * 100)
  if (diff === 0) return { pct: '0%', word: 'same' }
  if (diff < 0) return { pct: `-${Math.abs(diff)}%`, word: 'smaller' }
  return { pct: `+${diff}%`, word: 'larger' }
}

function useObjectUrl(file: File | null): string | null {
  const [url, setUrl] = useState<string | null>(null)
  useEffect(() => {
    if (!file) { setUrl(null); return }
    const u = URL.createObjectURL(file)
    setUrl(u)
    return () => URL.revokeObjectURL(u)
  }, [file])
  return url
}

// ── Single preview slot ──────────────────────────────────────────────────────

function PreviewSlot({
  index,
  file,
  initialResult,
  initialOptions,
  onResultEdit,
  onOptionChange,
  convertFn,
  afterLabel,
}: {
  index: number
  file: File
  initialResult: File | null
  initialOptions: ToolOptions
  onResultEdit?: (index: number, newFile: File) => void
  onOptionChange?: (name: string, value: unknown) => void
  convertFn: PreviewConvertFn
  afterLabel: string
}) {
  const baseQuality = typeof initialOptions.quality === 'number' ? initialOptions.quality : 80

  const [mode, setMode] = useState<'split' | 'side'>('split')
  const [fullscreen, setFullscreen] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [dividerX, setDividerX] = useState(50)
  const [quality, setQuality] = useState<number>(baseQuality)
  const [currentResult, setCurrentResult] = useState<File | null>(initialResult)
  const [reCompressing, setReCompressing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  // Cache source bytes in a JS-owned File so re-compress on options change
  // survives the original File handle going stale between reads
  // (Firefox/macOS NotReadableError when the OS touches the backing file).
  const [cachedFile, setCachedFile] = useState<File | null>(null)
  useEffect(() => {
    let cancelled = false
    setCachedFile(null)
    readFileBytes(file)
      .then((bytes) => {
        if (cancelled) return
        setCachedFile(
          new File([bytes], file.name, { type: file.type, lastModified: file.lastModified }),
        )
      })
      .catch(() => { /* fall back to raw file on next convertFn call */ })
    return () => { cancelled = true }
  }, [file])

  // Serialize the options-panel state so any field change (lossless,
  // maxDimension, stripMetadata, sharpen, method, quality, …) becomes a
  // single stable dependency for the recompress effect below.
  const optionsKey = useMemo(() => JSON.stringify(initialOptions), [initialOptions])

  // Debounced re-compress on quality/options change (and initial seed
  // when no result yet).
  const jobId = useRef(0)
  const lastAppliedQuality = useRef<number | null>(initialResult ? baseQuality : null)
  const lastAppliedOptionsKey = useRef<string | null>(initialResult ? optionsKey : null)

  // Reset view when the underlying source file changes (not when
  // initialResult updates — that would clobber the user's per-image
  // quality override, since onResultEdit flows back through ToolShell
  // and updates initialResult).
  const seededForFile = useRef<File | null>(null)
  useEffect(() => {
    if (seededForFile.current === file) return
    seededForFile.current = file
    setZoom(1); setPan({ x: 0, y: 0 }); setDividerX(50)
    setQuality(baseQuality)
    setCurrentResult(initialResult)
    setError(null)
    lastAppliedQuality.current = initialResult ? baseQuality : null
    lastAppliedOptionsKey.current = initialResult ? optionsKey : null
  }, [file, initialResult, baseQuality, optionsKey])

  // When the options panel changes its quality baseline, adopt it as the
  // slot's quality too — the options panel is the master control.
  useEffect(() => {
    setQuality(baseQuality)
  }, [baseQuality])

  useEffect(() => {
    // Run when quality or any other option drifts from what we last
    // applied — or when we've never compressed this file yet.
    if (
      lastAppliedQuality.current === quality &&
      lastAppliedOptionsKey.current === optionsKey
    ) return
    const myId = ++jobId.current
    setReCompressing(true)
    setError(null)
    const isSeed =
      lastAppliedQuality.current === null || lastAppliedOptionsKey.current === null
    const delay = isSeed ? 0 : 350
    const t = setTimeout(async () => {
      try {
        const res = await convertFn(cachedFile ?? file, { ...initialOptions, quality })
        if (myId !== jobId.current) return
        const r = res[0]
        let outFile: File | null = null
        if (r instanceof File) outFile = r
        else if (r && !(r instanceof Error) && 'file' in r) outFile = r.file
        if (outFile) {
          setCurrentResult(outFile)
          lastAppliedQuality.current = quality
          lastAppliedOptionsKey.current = optionsKey
          onResultEdit?.(index, outFile)
        } else if (r instanceof Error) {
          setError(r.message)
        }
      } catch (e) {
        if (myId === jobId.current) setError(e instanceof Error ? e.message : 'Preview failed')
      } finally {
        if (myId === jobId.current) setReCompressing(false)
      }
    }, delay)
    return () => clearTimeout(t)
  }, [quality, optionsKey, file, cachedFile, index, onResultEdit, initialOptions, convertFn])

  const isHeic = /\.(heic|heif)$/i.test(file.name) || file.type === 'image/heic' || file.type === 'image/heif'
  const isRaw = /\.(cr2|cr3|nef|nrw|arw|raf|orf|rw2|pef|x3f|srw|dng)$/i.test(file.name)
  const rawOriginalUrl = useObjectUrl(file)
  const compressedUrl = useObjectUrl(currentResult)
  // Browsers can't render HEIC in <img>. Fall back to the decoded result
  // for the "Original" pane so the user sees their photo — the size label
  // still reflects the source file's bytes.
  const originalUrl = (isHeic || isRaw) ? compressedUrl : rawOriginalUrl

  // ── Pan drag ──
  const containerRef = useRef<HTMLDivElement>(null)
  const panDragging = useRef(false)
  const panStart = useRef({ clientX: 0, clientY: 0, panX: 0, panY: 0 })

  const onPanPointerDown = (e: React.PointerEvent) => {
    if (zoom <= 1) return
    panDragging.current = true
    ;(e.currentTarget as Element).setPointerCapture(e.pointerId)
    panStart.current = { clientX: e.clientX, clientY: e.clientY, panX: pan.x, panY: pan.y }
  }
  const onPanPointerMove = (e: React.PointerEvent) => {
    if (!panDragging.current) return
    setPan({
      x: panStart.current.panX + (e.clientX - panStart.current.clientX),
      y: panStart.current.panY + (e.clientY - panStart.current.clientY),
    })
  }
  const onPanPointerUp = () => { panDragging.current = false }

  // Zoom around container center (used by slider) — keeps the middle of the
  // viewer visually anchored as zoom changes, instead of drifting toward the
  // top-left because transformOrigin is 0,0.
  const zoomAroundCenter = (nz: number) => {
    const el = containerRef.current
    if (!el) { setZoom(nz); return }
    const rect = el.getBoundingClientRect()
    const cx = rect.width / 2
    const cy = rect.height / 2
    setZoom((z) => {
      const ratio = nz / z
      setPan((p) => ({ x: cx - ratio * (cx - p.x), y: cy - ratio * (cy - p.y) }))
      return nz
    })
  }

  // Wheel zoom (bonus — slider is primary)
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const handler = (e: WheelEvent) => {
      e.preventDefault()
      const rect = el.getBoundingClientRect()
      const cx = e.clientX - rect.left
      const cy = e.clientY - rect.top
      const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15
      setZoom((z) => {
        const nz = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, z * factor))
        const ratio = nz / z
        setPan((p) => ({ x: cx - ratio * (cx - p.x), y: cy - ratio * (cy - p.y) }))
        return nz
      })
    }
    el.addEventListener('wheel', handler, { passive: false })
    return () => el.removeEventListener('wheel', handler)
  }, [])

  // ── Divider drag (split mode only) ──
  const dividerDragging = useRef(false)
  const updateDivider = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setDividerX(Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)))
  }, [])
  const onDividerPointerDown = (e: React.PointerEvent) => {
    e.stopPropagation()
    dividerDragging.current = true
    ;(e.target as Element).setPointerCapture(e.pointerId)
    updateDivider(e.clientX)
  }
  const onDividerPointerMove = (e: React.PointerEvent) => {
    if (dividerDragging.current) updateDivider(e.clientX)
  }
  const onDividerPointerUp = () => { dividerDragging.current = false }

  const imgTransform = `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`
  const savedPct = currentResult ? pctSmaller(file.size, currentResult.size) : '—'
  const delta = currentResult ? sizeDelta(file.size, currentResult.size) : null
  const sizeLabel = delta ? `${delta.pct} ${delta.word}` : savedPct
  const qualityChanged = quality !== baseQuality

  // Escape to exit fullscreen
  useEffect(() => {
    if (!fullscreen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setFullscreen(false) }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [fullscreen])

  const viewerHeight = fullscreen ? '100%' : 360

  if (!rawOriginalUrl) return null

  return (
    <div className={fullscreen
      ? 'fixed inset-0 z-50 flex flex-col gap-2 bg-bg p-4'
      : 'space-y-2 rounded-lg border border-border bg-bg-elevated p-3'}>
      {/* Filename + mode toggle + fullscreen */}
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-xs font-medium text-fg" title={file.name}>{file.name}</span>
        <div className="flex shrink-0 items-center gap-2">
          <div className="flex items-center gap-1 rounded border border-border bg-bg p-0.5">
            <button
              type="button"
              onClick={() => setMode('split')}
              className={`rounded px-2 py-0.5 text-xs transition-colors ${mode === 'split' ? 'bg-primary text-white' : 'text-fg-muted hover:text-fg'}`}
            >
              Split
            </button>
            <button
              type="button"
              onClick={() => setMode('side')}
              className={`rounded px-2 py-0.5 text-xs transition-colors ${mode === 'side' ? 'bg-primary text-white' : 'text-fg-muted hover:text-fg'}`}
            >
              Side-by-side
            </button>
          </div>
          <button
            type="button"
            onClick={() => setFullscreen((v) => !v)}
            title={fullscreen ? 'Exit fullscreen (Esc)' : 'Fullscreen'}
            className="rounded border border-border bg-bg px-2 py-0.5 text-xs text-fg-muted transition-colors hover:text-fg"
          >
            {fullscreen ? 'Exit' : 'Fullscreen'}
          </button>
        </div>
      </div>

      {/* Zoom slider */}
      <div className="flex items-center gap-2">
        <span className="w-10 shrink-0 text-xs text-fg-subtle">Zoom</span>
        <input
          type="range"
          min={MIN_ZOOM}
          max={MAX_ZOOM}
          step={0.1}
          value={zoom}
          onChange={(e) => zoomAroundCenter(parseFloat(e.target.value))}
          className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-border accent-primary"
        />
        <span className="w-10 shrink-0 text-right text-xs tabular-nums text-fg-muted">{zoom.toFixed(1)}×</span>
        <button
          type="button"
          onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }) }}
          disabled={zoom === 1 && pan.x === 0 && pan.y === 0}
          className="shrink-0 rounded px-2 py-0.5 text-xs text-fg-muted transition-colors hover:bg-bg-hover disabled:opacity-40"
        >
          Fit
        </button>
      </div>

      {/* Viewer */}
      {mode === 'split' ? (
        <div
          ref={containerRef}
          className={`relative select-none overflow-hidden rounded border border-border bg-[repeating-conic-gradient(#e5e7eb_0%_25%,white_0%_50%)] bg-[length:16px_16px] ${fullscreen ? 'min-h-0 flex-1' : ''}`}
          style={fullscreen ? undefined : { height: viewerHeight }}
        >
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - dividerX}% 0 0)` }}>
            {originalUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={originalUrl} alt="Original" className="absolute inset-0 h-full w-full object-contain"
                style={{ transform: imgTransform, transformOrigin: '0 0' }} draggable={false} />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs text-fg-subtle">Decoding…</div>
            )}
          </div>
          <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${dividerX}%)` }}>
            {compressedUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={compressedUrl} alt="Compressed" className="absolute inset-0 h-full w-full object-contain"
                style={{ transform: imgTransform, transformOrigin: '0 0' }} draggable={false} />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs text-fg-subtle">Processing…</div>
            )}
          </div>
          <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.25)]"
            style={{ left: `${dividerX}%`, transform: 'translateX(-50%)' }} />
          <div
            className="absolute inset-y-0 z-20 w-4 -translate-x-1/2 cursor-ew-resize touch-none"
            style={{ left: `${dividerX}%` }}
            onPointerDown={onDividerPointerDown}
            onPointerMove={onDividerPointerMove}
            onPointerUp={onDividerPointerUp}
          />
          <div
            className="absolute top-1/2 z-20 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none items-center justify-center rounded-full border border-border bg-white shadow-md"
            style={{ left: `${dividerX}%` }}
            onPointerDown={onDividerPointerDown}
            onPointerMove={onDividerPointerMove}
            onPointerUp={onDividerPointerUp}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
              <path d="M4 3L1 6L4 9M8 3L11 6L8 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div
            className={`absolute inset-0 z-10 touch-none ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''}`}
            onPointerDown={zoom > 1 ? onPanPointerDown : undefined}
            onPointerMove={zoom > 1 ? onPanPointerMove : undefined}
            onPointerUp={zoom > 1 ? onPanPointerUp : undefined}
          />
          <div className="pointer-events-none absolute bottom-1.5 left-1.5 z-30 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white">
            Original · {formatBytes(file.size)}
          </div>
          <div className="pointer-events-none absolute bottom-1.5 right-1.5 z-30 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white">
            {currentResult
              ? `${afterLabel} · ${formatBytes(currentResult.size)} · ${sizeLabel}`
              : 'Processing…'}
          </div>
        </div>
      ) : (
        <div
          ref={containerRef}
          className={`grid grid-cols-1 gap-1 overflow-hidden rounded border border-border sm:grid-cols-2 ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''} ${fullscreen ? 'min-h-0 flex-1' : ''}`}
          style={fullscreen ? undefined : { height: viewerHeight }}
          onPointerDown={zoom > 1 ? onPanPointerDown : undefined}
          onPointerMove={zoom > 1 ? onPanPointerMove : undefined}
          onPointerUp={zoom > 1 ? onPanPointerUp : undefined}
        >
          {(['original', 'compressed'] as const).map((side) => {
            const url = side === 'original' ? originalUrl : compressedUrl
            const label = side === 'original'
              ? `Original · ${formatBytes(file.size)}`
              : currentResult
                ? `${afterLabel} · ${formatBytes(currentResult.size)} · ${sizeLabel}`
                : 'Processing…'
            return (
              <div key={side} className="relative select-none overflow-hidden bg-[repeating-conic-gradient(#e5e7eb_0%_25%,white_0%_50%)] bg-[length:16px_16px]">
                {url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={url}
                    alt={side}
                    className="absolute inset-0 h-full w-full object-contain"
                    style={{ transform: imgTransform, transformOrigin: '0 0' }}
                    draggable={false}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-fg-subtle">Processing…</div>
                )}
                <div className="pointer-events-none absolute bottom-1.5 left-1.5 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white">
                  {label}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Quality slider — hidden for lossless outputs (PNG) and RAW inputs */}
      {!(file.type === 'image/png' || /\.png$/i.test(file.name) || isRaw) && (
      <div className="flex items-center gap-2">
        <span className="w-14 shrink-0 text-xs text-fg-subtle">Quality</span>
        <input
          type="range"
          min={1}
          max={100}
          step={1}
          value={quality}
          onChange={(e) => {
            const q = parseInt(e.target.value, 10)
            setQuality(q)
            onOptionChange?.('quality', q)
          }}
          className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-border accent-primary"
        />
        <span className="w-10 shrink-0 text-right text-xs tabular-nums text-fg-muted">{quality}</span>
        <span className="w-24 shrink-0 text-right text-[10px] text-fg-subtle">
          {reCompressing ? 'Re-compressing…' : qualityChanged ? 'Override applied' : ` `}
        </span>
      </div>
      )}

      {error && <div className="text-[11px] text-red-600">{error}</div>}
    </div>
  )
}

// ── Root export ──────────────────────────────────────────────────────────────

function ConversionPreview({
  files,
  results,
  options,
  onResultEdit,
  onOptionChange,
  convertFn,
  afterLabel,
  headerLabel,
}: SlotProps) {
  const slots = useMemo(() => {
    const out: Array<{ index: number; file: File; result: File | null }> = []
    for (let i = 0; i < files.length && out.length < MAX_PREVIEW; i++) {
      out.push({ index: i, file: files[i], result: results[i] ?? null })
    }
    return out
  }, [files, results])

  if (slots.length === 0) return null

  const remaining = files.length - slots.length

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium text-fg">{headerLabel}</span>
        {remaining > 0 && (
          <span className="text-xs text-fg-subtle">
            Showing first {slots.length} of {files.length}. The rest are ready in the results below.
          </span>
        )}
      </div>

      <div className="flex flex-col gap-3">
        {slots.map((s) => (
          <PreviewSlot
            key={`${s.file.name}-${s.file.size}-${s.index}`}
            index={s.index}
            file={s.file}
            initialResult={s.result}
            initialOptions={options}
            onResultEdit={onResultEdit}
            onOptionChange={onOptionChange}
            convertFn={convertFn}
            afterLabel={afterLabel}
          />
        ))}
      </div>

      <p className="text-[11px] text-fg-subtle">
        Tip: adjust each image&rsquo;s slider to fine-tune — changes are applied to that file&rsquo;s
        download and to the ZIP.
      </p>
    </div>
  )
}

export function ImageCompressionPreview(props: Props) {
  return (
    <ConversionPreview
      {...props}
      convertFn={(file, options) => imageCompress([file], options)}
      afterLabel="Compressed"
      headerLabel="Before / After preview"
    />
  )
}

export function WebpConversionPreview(props: Props) {
  return (
    <ConversionPreview
      {...props}
      convertFn={(file, options) =>
        libvipsConvert([file], 'webp', { ...options, __previewFast: true })
      }
      afterLabel="WebP"
      headerLabel="Before / After WebP preview"
    />
  )
}

export function AvifConversionPreview(props: Props) {
  return (
    <ConversionPreview
      {...props}
      convertFn={(file, options) =>
        libvipsConvert([file], 'avif', { ...options, __previewFast: true })
      }
      afterLabel="AVIF"
      headerLabel="Before / After AVIF preview"
    />
  )
}

export function PngConversionPreview(props: Props) {
  return (
    <ConversionPreview
      {...props}
      convertFn={(file, options) => libvipsConvert([file], 'png', options)}
      afterLabel="PNG"
      headerLabel="Before / After PNG preview"
    />
  )
}

export function JpgConversionPreview(props: Props) {
  return (
    <ConversionPreview
      {...props}
      convertFn={(file, options) => libvipsConvert([file], 'jpg', options)}
      afterLabel="JPG"
      headerLabel="Before / After JPG preview"
    />
  )
}

export function BmpConversionPreview(props: Props) {
  return (
    <ConversionPreview
      {...props}
      convertFn={(file, options) => libvipsConvert([file], 'bmp', options)}
      afterLabel="BMP"
      headerLabel="Before / After BMP preview"
    />
  )
}

export function TiffConversionPreview(props: Props) {
  return (
    <ConversionPreview
      {...props}
      convertFn={(file, options) => libvipsConvert([file], 'tiff', options)}
      afterLabel="TIFF"
      headerLabel="Before / After TIFF preview"
    />
  )
}

export function SvgToWebpConversionPreview(props: Props) {
  return (
    <ConversionPreview
      {...props}
      convertFn={(file, options) => svgConvert([file], 'webp', options)}
      afterLabel="WebP"
      headerLabel="Before / After WebP preview"
    />
  )
}

export function SvgToPngConversionPreview(props: Props) {
  return (
    <ConversionPreview
      {...props}
      convertFn={(file, options) => svgConvert([file], 'png', options)}
      afterLabel="PNG"
      headerLabel="Before / After PNG preview"
    />
  )
}

export function SvgToJpgConversionPreview(props: Props) {
  return (
    <ConversionPreview
      {...props}
      convertFn={(file, options) => svgConvert([file], 'jpg', options)}
      afterLabel="JPG"
      headerLabel="Before / After JPG preview"
    />
  )
}

export function RawToPngPreview(props: Props) {
  return (
    <ConversionPreview
      {...props}
      convertFn={(file, options) => rawToPng([file], options)}
      afterLabel="PNG"
      headerLabel="RAW → PNG preview"
    />
  )
}
