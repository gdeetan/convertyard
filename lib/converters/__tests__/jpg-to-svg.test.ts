import { describe, it, expect, vi, beforeEach } from 'vitest'
import { binarizeImageData, jpgToSvgConvert } from '../jpg-to-svg'

function makeImageData(pixels: number[][]): ImageData {
  // pixels is array of [r, g, b, a] tuples
  const data = new Uint8ClampedArray(pixels.flat())
  return { data, width: pixels.length, height: 1 } as unknown as ImageData
}

// Mock createImageBitmap — returns an object with width/height and close()
vi.stubGlobal('createImageBitmap', vi.fn().mockResolvedValue({ width: 2, height: 2, close: vi.fn() }))

// Mock OffscreenCanvas with a canvas that returns fixed ImageData
const mockGetImageData = vi.fn().mockReturnValue(
  makeImageData([[50, 50, 50, 255], [200, 200, 200, 255], [50, 50, 50, 255], [200, 200, 200, 255]])
)
const mockPutImageData = vi.fn()
const mockDrawImage = vi.fn()
vi.stubGlobal('OffscreenCanvas', vi.fn().mockImplementation(function () {
  return {
    width: 2,
    height: 2,
    getContext: () => ({
      drawImage: mockDrawImage,
      getImageData: mockGetImageData,
      putImageData: mockPutImageData,
    }),
  }
}))

// Mock imagetracerjs
vi.mock('imagetracerjs', () => ({
  default: {
    imagedataToSVG: vi.fn().mockReturnValue('<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0"/></svg>'),
  },
}))

vi.mock('../png-to-svg-convert', () => ({
  optimizeSvg: vi.fn().mockImplementation((svg: string) => Promise.resolve(svg)),
  medianFilter3x3: vi.fn().mockImplementation((imageData: ImageData) => imageData),
  normalizeSupersampledSvg: vi.fn().mockImplementation((svg: string) => svg),
  scaledSize: vi.fn().mockImplementation((w: number, h: number) => ({ width: w, height: h })),
}))

describe('binarizeImageData', () => {
  it('turns a dark pixel (luminance < threshold) to black opaque', () => {
    // R=50, G=50, B=50 → luminance ≈ 50, below threshold 128
    const input = makeImageData([[50, 50, 50, 255]])
    const result = binarizeImageData(input, 128)
    expect(result.data[0]).toBe(0)   // R
    expect(result.data[1]).toBe(0)   // G
    expect(result.data[2]).toBe(0)   // B
    expect(result.data[3]).toBe(255) // A — fully opaque
  })

  it('turns a light pixel (luminance >= threshold) to transparent', () => {
    // R=200, G=200, B=200 → luminance ≈ 200, above threshold 128
    const input = makeImageData([[200, 200, 200, 255]])
    const result = binarizeImageData(input, 128)
    expect(result.data[3]).toBe(0) // A — fully transparent
  })

  it('respects the threshold: pixel exactly at threshold becomes transparent', () => {
    // R=128, G=128, B=128 → luminance = 128, NOT below threshold
    const input = makeImageData([[128, 128, 128, 255]])
    const result = binarizeImageData(input, 128)
    expect(result.data[3]).toBe(0)
  })

  it('handles threshold=0: all pixels become transparent', () => {
    const input = makeImageData([[0, 0, 0, 255]])
    const result = binarizeImageData(input, 0)
    expect(result.data[3]).toBe(0)
  })

  it('handles threshold=255: all pixels become black', () => {
    const input = makeImageData([[254, 254, 254, 255]])
    const result = binarizeImageData(input, 255)
    expect(result.data[3]).toBe(255)
    expect(result.data[0]).toBe(0)
  })

  it('uses standard luminance weights (0.299R + 0.587G + 0.114B)', () => {
    // Pure green: luminance = 0.587 * 200 ≈ 117 — below threshold 128 → black
    const input = makeImageData([[0, 200, 0, 255]])
    const result = binarizeImageData(input, 128)
    expect(result.data[3]).toBe(255) // should be black (opaque)
  })

  it('preserves fully transparent pixels unchanged', () => {
    // A=0 pixel with dark RGB — should not become black
    const input = makeImageData([[0, 0, 0, 0]])
    const result = binarizeImageData(input, 128)
    expect(result.data[3]).toBe(0)
  })

  it('mutates the passed ImageData in place and returns it', () => {
    const input = makeImageData([[50, 50, 50, 255]])
    const result = binarizeImageData(input, 128)
    expect(result).toBe(input)
  })

  it('processes multiple pixels correctly', () => {
    const input = makeImageData([[50, 50, 50, 255], [200, 200, 200, 255]])
    const result = binarizeImageData(input, 128)
    expect(result.data[3]).toBe(255)  // pixel 0: dark → opaque
    expect(result.data[7]).toBe(0)    // pixel 1: light → transparent
  })
})

describe('jpgToSvgConvert', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Restore default mocks after clearAllMocks wipes return values
    vi.mocked(globalThis.createImageBitmap).mockResolvedValue({ width: 2, height: 2, close: vi.fn() } as unknown as ImageBitmap)
    mockGetImageData.mockReturnValue(
      makeImageData([[50, 50, 50, 255], [200, 200, 200, 255], [50, 50, 50, 255], [200, 200, 200, 255]])
    )
  })

  it('returns one result per input file', async () => {
    const files = [
      new File(['fake'], 'logo.jpg', { type: 'image/jpeg' }),
      new File(['fake'], 'icon.png', { type: 'image/png' }),
    ]
    const results = await jpgToSvgConvert(files, { threshold: 128, pathomit: 8 })
    expect(results).toHaveLength(2)
  })

  it('output files have .svg extension and image/svg+xml type', async () => {
    const files = [new File(['fake'], 'logo.jpg', { type: 'image/jpeg' })]
    const results = await jpgToSvgConvert(files, { threshold: 128, pathomit: 8 })
    const file = results[0] as File
    expect(file.name).toBe('logo.svg')
    expect(file.type).toBe('image/svg+xml')
  })

  it('reports progress for each file', async () => {
    const progress: Array<[number, number]> = []
    const files = [new File(['fake'], 'a.jpg', { type: 'image/jpeg' })]
    await jpgToSvgConvert(files, { threshold: 128, pathomit: 8 }, (i, pct) => {
      progress.push([i, pct])
    })
    expect(progress.some(([i, pct]) => i === 0 && pct === 10)).toBe(true)
    expect(progress.some(([i, pct]) => i === 0 && pct === 100)).toBe(true)
  })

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

  it('uses 16 colors and skips binarization when color mode is enabled', async () => {
    const ImageTracerMod = await import('imagetracerjs')
    const imagedataToSVGSpy = vi.mocked(ImageTracerMod.default.imagedataToSVG)
    const files = [new File(['fake'], 'logo.jpg', { type: 'image/jpeg' })]
    await jpgToSvgConvert(files, { threshold: 128, pathomit: 8, color: true })
    expect(imagedataToSVGSpy).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ numberofcolors: 16, colorsampling: 2 }),
    )
  })

  it('uses 2 colors and binarizes when color mode is off', async () => {
    const ImageTracerMod = await import('imagetracerjs')
    const imagedataToSVGSpy = vi.mocked(ImageTracerMod.default.imagedataToSVG)
    const files = [new File(['fake'], 'logo.jpg', { type: 'image/jpeg' })]
    await jpgToSvgConvert(files, { threshold: 128, pathomit: 8, color: false })
    expect(imagedataToSVGSpy).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ numberofcolors: 2, colorsampling: 0 }),
    )
  })

  it('catches errors per-file and continues', async () => {
    const createImageBitmapMock = vi.mocked(globalThis.createImageBitmap)
    createImageBitmapMock
      .mockRejectedValueOnce(new Error('decode failed'))
      .mockResolvedValueOnce({ width: 2, height: 2, close: vi.fn() } as unknown as ImageBitmap)

    const files = [
      new File(['bad'], 'bad.jpg', { type: 'image/jpeg' }),
      new File(['good'], 'good.jpg', { type: 'image/jpeg' }),
    ]
    const results = await jpgToSvgConvert(files, { threshold: 128, pathomit: 8 })
    expect(results[0]).toBeInstanceOf(Error)
    expect(results[1]).toBeInstanceOf(File)
  })
})
