import { rawToPng } from '@/lib/converters/raw-convert'
import { RawToPngPreview } from '@/components/image/CompressionPreview'
import type { ToolConfig } from '@/lib/types'

export const config: ToolConfig = {
  slug: 'raw-to-png',
  title: 'RAW to PNG Converter',
  subtitle: 'Convert camera RAW files to PNG. Supports CR2, NEF, ARW, RAF, DNG, and more. Runs in your browser.',
  bestFor: 'Best for photographers who need a shareable, lossless PNG from a RAW file without opening Lightroom or Photoshop.',
  category: 'images',
  accepts: [
    'image/x-adobe-dng',
    'image/x-canon-cr2',
    'image/x-canon-cr3',
    'image/x-nikon-nef',
    'image/x-nikon-nrw',
    'image/x-sony-arw',
    'image/x-fuji-raf',
    'image/x-olympus-orf',
    'image/x-panasonic-rw2',
    'image/x-pentax-pef',
    'image/x-sigma-x3f',
    'image/x-samsung-srw',
    'image/x-raw',
  ],
  acceptsExt: ['.dng', '.cr2', '.cr3', '.nef', '.nrw', '.arw', '.raf', '.orf', '.rw2', '.pef', '.x3f', '.srw'],
  outputExt: '.png',
  convertFn: (files, opts, onProgress, onResult) => rawToPng(files, opts, onProgress, onResult),
  previewPanel: RawToPngPreview,

  faq: [
    {
      q: 'Which RAW formats are supported?',
      a: 'This tool supports most major camera RAW formats: DNG (Adobe/Leica/Google Pixel), CR2 and CR3 (Canon), NEF and NRW (Nikon), ARW (Sony), RAF (Fuji), ORF (Olympus), RW2 (Panasonic), PEF (Pentax), X3F (Sigma), and SRW (Samsung). If your file is not accepted, it may be an obscure variant — try exporting as DNG from your camera software first.',
    },
    {
      q: 'Is the PNG output lossless?',
      a: 'Yes. RAW files store the full sensor data from your camera. Converting to PNG produces a lossless copy of that decoded image — no further quality is lost in the format conversion step.',
    },
    {
      q: 'Does converting RAW to PNG lose EXIF metadata?',
      a: 'Most EXIF metadata (camera model, shutter speed, ISO, GPS, etc.) is preserved in the PNG output. Some RAW-specific tags that have no PNG equivalent are dropped, but the standard photographic EXIF fields are retained.',
    },
    {
      q: 'Can I convert multiple RAW files at once?',
      a: 'Yes. Drop as many RAW files as you need. Each converts separately in your browser and results are available to download individually or as a ZIP.',
    },
    {
      q: 'Are my RAW files uploaded anywhere?',
      a: 'Never. Conversion runs entirely in your browser via WebAssembly. Your files never leave your device.',
    },
    {
      q: 'My RAW file is not accepted — why?',
      a: 'Some proprietary RAW variants use compression schemes not covered by LibRaw. If your file is rejected, export it as DNG first using Adobe DNG Converter (free), Lightroom, or your camera manufacturer\'s software, then drop the DNG here.',
    },
  ],

  relatedTools: ['png-to-jpg', 'compress-image', 'image-resizer', 'png-to-webp'],
  relatedArticles: [],

  meta: {
    title: 'RAW to PNG Converter — CR2, NEF, ARW, DNG — ConvertYard',
    description:
      'Convert camera RAW files to PNG in your browser. Supports CR2, CR3, NEF, ARW, RAF, ORF, RW2, DNG, and more. Batch convert locally — no uploads, no account needed.',
  },
}
