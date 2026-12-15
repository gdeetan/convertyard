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
      a: 'The current version of the tool can import the majority of RAW file formats available for digital cameras, including NEF and NRW (Nikon), CR2 and CR3 (Canon), ARW (Sony), RAF (Fujifilm), ORF (Olympus), RW2 (Panasonic), PEF (Pentax), X3F (Sigma), SRW (Samsung), and, of course, DNG (from Adobe, Leica, Google Pixel, and others). If you have a RAW file and the tool doesn\'t recognize it, it might be a very special flavor, and you might be able to export in DNG from your camera application instead!',
    },
    {
      q: 'Is the PNG output lossless?',
      a: 'Yes! RAW files hold all of the data captured by the camera\'s sensor, so when you convert that to a PNG (or any other lossless image file type), you\'re simply making a lossless copy of the already decoded image data.',
    },
    {
      q: 'Does converting RAW to PNG lose EXIF metadata?',
      a: 'Most of the EXIF data (camera model, shutter speed, ISO, GPS, etc.) is embedded in the PNGs. Some of the RAW-specific metadata cannot be embedded in PNGs and is omitted, but most of the standard EXIF data (from most photography cameras) is preserved.',
    },
    {
      q: 'Can I convert multiple RAW files at once?',
      a: 'Yes. Just upload as many RAW files as you\'d like to convert. Each one gets processed in your browser, and you can download each result on its own or get a zip with all of them in it!',
    },
    {
      q: 'Are my RAW files uploaded anywhere?',
      a: 'No. Nothing leaves your browser — conversion is done using WebAssembly, and your files stay on your local disk.',
    },
    {
      q: 'My RAW file is not accepted — why?',
      a: 'Some proprietary RAW formats use compression algorithms that are not supported by LibRaw. If your file is not supported, you can convert it to DNG using the free Adobe DNG Converter, or using Lightroom or software provided by your camera manufacturer, and upload the DNG instead.',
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
