import { libvipsConvert } from '@/lib/converters/libvips'
import { WebpConversionPreview } from '@/components/image/CompressionPreview'
import type { ToolConfig } from '@/lib/types'

export const config: ToolConfig = {
  slug: 'avif-to-webp',
  title: 'AVIF to WebP Converter',
  subtitle: 'Both modern formats, both smaller than JPG. Convert your AVIF files to WebP without uploading anything.',
  bestFor: 'Best for switching to WebP when a CMS, CDN, or tool accepts WebP but not AVIF.',
  category: 'images',
  accepts: ['image/avif'],
  acceptsExt: ['.avif'],
  outputExt: '.webp',
  convertFn: (files, opts, onProgress, onResult) =>
      libvipsConvert(files, 'webp', opts, onProgress, onResult),
  enablePresets: true,

  previewPanel: WebpConversionPreview,

  options: [
    {
      type: 'slider',
      name: 'quality',
      label: 'Quality',
      min: 1,
      max: 100,
      step: 1,
      default: 80,
      hint: '80 gives excellent quality — AVIF and WebP are close in efficiency',
    },
    {
      type: 'toggle',
      name: 'lossless',
      label: 'Lossless mode',
      default: false,
      hint: 'Pixel-perfect output — larger files, ignores the quality slider',
    },
    {
      type: 'slider',
      name: 'method',
      label: 'Compression effort',
      min: 0,
      max: 6,
      step: 1,
      default: 4,
      hint: '0 = fastest encode (larger file), 6 = smallest file (slower)',
    },
    {
      type: 'number',
      name: 'maxDimension',
      label: 'Max dimension (px)',
      min: 0,
      max: 16000,
      step: 1,
      default: 0,
      hint: 'Downscales the longer edge. 0 = keep original size. Never upscales.',
    },
    {
      type: 'toggle',
      name: 'autoOrient',
      label: 'Auto-orient',
      default: true,
      hint: 'Fixes rotation using EXIF data if present',
    },
    {
      type: 'toggle',
      name: 'stripMetadata',
      label: 'Strip metadata',
      default: false,
      hint: 'Removes EXIF and camera data from the output WebP',
    },
  ],

  faq: [
    {
      q: 'Are my AVIF files uploaded to convert them?',
      a: 'No. Conversion runs entirely in your browser using WebAssembly. Your files never leave your device.',
    },
    {
      q: 'Why convert AVIF to WebP?',
      a: 'WebP has <strong>broader app, CMS, and CDN support</strong> (most of which haven\'t upgraded to AVIF since its introduction in <strong>2022</strong>). If a service <strong>supports WebP but not AVIF</strong>, deliver WebP.',
    },
    {
      q: 'What is the actual difference between AVIF and WebP?',
      a: 'AVIF, at a given quality level, achieves compression gains of <strong>6–35% over WebP</strong>. It supports <strong>HDR and wider color gamuts</strong>, and is based on the <strong>AV1 codec</strong>. WebP is <strong>quicker to encode</strong>, available in more tools, and has been around since <strong>2010</strong>.',
    },
    {
      q: 'Will I lose quality converting AVIF to WebP?',
      a: 'At <strong>quality 80</strong>, the difference is likely to be negligible for most images. Note that re-encoding (AVIF to WebP) introduces some amount of <strong>generation loss</strong>, depending on what quality you choose. You may want to consider turning on <strong>lossless mode</strong> to avoid this if image quality is super important to you (this just means the file will be larger, but the output will be <strong>perfectly identical to the input</strong>).',
    },
    {
      q: 'Can AVIF transparency be preserved in WebP?',
      a: 'AVIF to WebP conversions <strong>preserve alpha channels</strong>. If your AVIF has any transparent pixels, they\'ll be preserved. Note that WebP doesn\'t require a solid background color; <strong>alpha channel data is fully supported</strong>.',
    },
  ],

  relatedTools: ['webp-to-avif', 'avif-to-jpg', 'avif-to-png', 'png-to-webp'],
  relatedArticles: ['avif-vs-webp-vs-jpeg-2026', 'batch-convert-images'],

  meta: {
    title: 'AVIF to WebP Converter — ConvertYard',
    description:
      'Convert AVIF to WebP in your browser. Batch up to 1,000 files — no uploads, no account, no watermarks. Handles quality, lossless mode, and resize.',
  },
}
