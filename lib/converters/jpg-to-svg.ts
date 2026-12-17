// eslint-disable-next-line @typescript-eslint/no-explicit-any
declare module 'imagetracerjs'

import type { ConversionResult, ToolOptions } from '@/lib/types'
import { medianFilter3x3, normalizeSupersampledSvg, optimizeSvg, scaledSize } from './png-to-svg-convert'

export function binarizeImageData(imageData: ImageData, threshold: number): ImageData {
  const { data } = imageData
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] === 0) continue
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
  colorMode: boolean,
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
  if (!colorMode) {
    binarizeImageData(imageData, threshold)
  }
  medianFilter3x3(imageData)

  const tracerOpts = colorMode
    ? { numberofcolors: 16, colorsampling: 2, ltres: 1, qtres: 2, pathomit, scale: 1, strokewidth: 1, linefilter: true }
    : { numberofcolors: 2, colorsampling: 0, ltres: 1, qtres: 2, pathomit, scale: 1, strokewidth: 1, linefilter: true }

  let svgStr: string = ImageTracer.imagedataToSVG(imageData, tracerOpts)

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
  const colorMode = opts.color === true
  const previewMaxEdge = typeof opts.previewMaxEdge === 'number' ? opts.previewMaxEdge : undefined
  const results: ConversionResult[] = []

  for (let i = 0; i < files.length; i++) {
    onProgress?.(i, 10)
    try {
      onProgress?.(i, 40)
      const out = await traceFile(files[i], threshold, pathomit, colorMode, previewMaxEdge)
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
