import { libvipsConvert } from '@/lib/converters/libvips'
import { WebpConversionPreview } from '@/components/image/CompressionPreview'
import type { ToolConfig } from '@/lib/types'

export const config: ToolConfig = {
  slug: 'bmp-to-webp',
  title: 'BMP to WebP Converter',
  subtitle: 'BMP to modern WebP — dramatically smaller files, wider web support. Batch 1,000+ images in your browser.',
  bestFor: 'Best for converting BMP assets to a web-ready format without the compatibility concerns of AVIF.',
  category: 'images',
  accepts: ['image/bmp', 'image/x-bmp', 'image/x-ms-bmp'],
  acceptsExt: ['.bmp'],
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
      hint: '80 is the sweet spot — dramatically smaller than BMP with no visible quality loss',
    },
    {
      type: 'toggle',
      name: 'lossless',
      label: 'Lossless mode',
      default: false,
      hint: 'Pixel-perfect output — still much smaller than BMP, ignores the quality slider',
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
      name: 'stripMetadata',
      label: 'Strip metadata',
      default: false,
      hint: 'Removes any embedded metadata from the output WebP',
    },
  ],

  faq: [
    {
      q: 'Are my BMP files uploaded to convert them?',
      a: 'No, the conversion runs entirely in your browser using <strong>WebAssembly technology</strong>, and <strong>none of your files will ever leave your device</strong>.',
    },
    {
      q: 'How does WebP compare to BMP?',
      a: 'BMP is <strong>uncompressed</strong> and stores each pixel completely. WebP compresses the data using more modern <strong>lossless or lossy compression algorithms</strong>. Depending on the quality (80 in this case), compressed WebP files will be <strong>10–50 times smaller</strong> than the original BMP — a <strong>6 MB BMP</strong> might compress down to a <strong>150–400 KB WebP</strong> file. Using WebP\'s lossless algorithm, files are typically still <strong>3–5 times smaller</strong> than BMP.',
    },
    {
      q: 'When should I choose WebP over AVIF for BMP conversion?',
      a: 'As WebP is now supported by <strong>nearly all web browsers</strong> (Chrome, Edge, Firefox, Safari), you will be able to use it on <strong>over 97% of websites</strong>. <a href="/bmp-to-avif/">AVIF</a> will result in slightly smaller files, but not all software — most likely including image editing tools and Content Management Systems — supported AVIF in 2022, so use WebP if you\'re unsure.',
    },
    {
      q: 'Does WebP work in all browsers?',
      a: 'WebP is supported in <strong>modern browsers (Chrome, Firefox, Safari, Edge) since at least 2020</strong> (Safari since version 14). That\'s around <strong>97% of web traffic</strong>. If the target environment isn\'t web or isn\'t compatible with WebP, you may want to use <a href="/bmp-to-jpg/">JPG</a> instead.',
    },
    {
      q: 'Can I batch convert BMP files?',
      a: 'Yes, you can <strong>upload a folder full of BMP files</strong>. They are relatively large files, so processing a large batch might take some time. You can <strong>download all the converted files in a ZIP file</strong>.',
    },
  ],

  relatedTools: ['bmp-to-jpg', 'bmp-to-png', 'jpg-to-webp', 'png-to-webp'],
  relatedArticles: ['avif-vs-webp-vs-jpeg-2026', 'batch-convert-images'],

  meta: {
    title: 'BMP to WebP Converter — ConvertYard',
    description:
      'Convert BMP to WebP in your browser. Batch up to 1,000 files — no uploads, no account, no watermarks. 10–50x smaller than BMP with excellent quality.',
  },
}
