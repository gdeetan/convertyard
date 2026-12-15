import type { ToolOptions, ConversionResult } from '@/lib/types'
import { readFileBytes } from '@/lib/utils/materialize-file'

function toRgba(
  data: Uint8Array | Uint16Array,
  width: number,
  height: number,
  bits: number,
  colors: number,
): Uint8ClampedArray {
  const scale = bits === 16 ? 255 / 65535 : 1
  const rgba = new Uint8ClampedArray(width * height * 4)

  for (let i = 0; i < width * height; i++) {
    if (colors === 1) {
      const v = Math.round((data[i] as number) * scale)
      rgba[i * 4] = v; rgba[i * 4 + 1] = v; rgba[i * 4 + 2] = v
    } else {
      rgba[i * 4]     = Math.round((data[i * colors]     as number) * scale)
      rgba[i * 4 + 1] = Math.round((data[i * colors + 1] as number) * scale)
      rgba[i * 4 + 2] = Math.round((data[i * colors + 2] as number) * scale)
    }
    rgba[i * 4 + 3] = 255
  }
  return rgba
}

// Process files sequentially — each LibRaw instance owns a WASM heap;
// running them all in parallel would exhaust memory on large batches.
export async function rawToPng(
  files: File[],
  _opts: ToolOptions,
  onProgress?: (fileIndex: number, pct: number) => void,
  onResult?: (fileIndex: number, result: ConversionResult) => void,
): Promise<ConversionResult[]> {
  const { default: LibRaw } = await import('libraw-wasm-nothread')
  const results: ConversionResult[] = []

  for (let i = 0; i < files.length; i++) {
    const file = files[i]
    onProgress?.(i, 5)
    const raw = new LibRaw()
    try {
      const bytes = await readFileBytes(file)
      onProgress?.(i, 20)

      await raw.open(bytes, { outputBps: 8 })
      onProgress?.(i, 50)

      const imageData = await raw.imageData()
      if (!imageData) throw new Error('LibRaw returned no image data')
      onProgress?.(i, 75)

      const { width, height, data, bits, colors } = imageData
      const rgba = toRgba(data, width, height, bits, colors)

      const canvas = new OffscreenCanvas(width, height)
      const ctx = canvas.getContext('2d')
      if (!ctx) throw new Error('Could not get 2D canvas context')
      ctx.putImageData(new ImageData(rgba as Uint8ClampedArray<ArrayBuffer>, width, height), 0, 0)

      const blob = await canvas.convertToBlob({ type: 'image/png' })
      const baseName = file.name.replace(/\.[^.]+$/, '')
      const result = new File([blob], `${baseName}.png`, { type: 'image/png' })

      results.push(result)
      onProgress?.(i, 100)
      onResult?.(i, result)
    } catch (err) {
      const error = new Error(`${file.name}: ${err instanceof Error ? err.message : 'conversion failed'}`)
      results.push(error)
      onResult?.(i, error)
    } finally {
      raw.dispose()
    }
  }

  return results
}
