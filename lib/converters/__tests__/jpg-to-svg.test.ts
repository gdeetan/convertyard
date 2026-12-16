import { describe, it, expect } from 'vitest'
import { binarizeImageData } from '../jpg-to-svg'

function makeImageData(pixels: number[][]): ImageData {
  // pixels is array of [r, g, b, a] tuples
  const data = new Uint8ClampedArray(pixels.flat())
  return { data, width: pixels.length, height: 1 } as unknown as ImageData
}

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
