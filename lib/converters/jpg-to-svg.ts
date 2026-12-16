import type { ConversionResult, ToolOptions } from '@/lib/types'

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

export async function jpgToSvgConvert(
  _files: File[],
  _opts: ToolOptions,
  _onProgress?: (fileIndex: number, pct: number) => void,
  _onResult?: (fileIndex: number, result: ConversionResult) => void,
): Promise<ConversionResult[]> {
  throw new Error('not implemented')
}
