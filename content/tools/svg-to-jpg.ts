import { svgConvert } from '@/lib/converters/svg-convert'
import { SvgToJpgConversionPreview } from '@/components/image/CompressionPreview'
import type { ToolConfig } from '@/lib/types'

export const config: ToolConfig = {
  slug: 'svg-to-jpg',
  title: 'SVG to JPG Converter',
  subtitle: 'Export SVG illustrations as JPG thumbnails. Set background colour and quality.',
  bestFor: 'Best for exporting SVG illustrations as JPG thumbnails for blog posts and social media previews.',
  category: 'images',
  accepts: ['image/svg+xml'],
  acceptsExt: ['.svg'],
  outputExt: '.jpg',
  convertFn: (files, opts, onProgress, onResult) => svgConvert(files, 'jpg', opts, onProgress, onResult),
  previewPanel: SvgToJpgConversionPreview,
  enablePresets: true,
  options: [
    {
      type: 'slider',
      name: 'scale',
      label: 'Scale',
      min: 1,
      max: 8,
      step: 1,
      default: 2,
      hint: '2× outputs at double the SVG\'s native size',
    },
    {
      type: 'number',
      name: 'outputWidth',
      label: 'Custom width (px)',
      min: 0,
      max: 8192,
      step: 1,
      default: 0,
      hint: 'Overrides scale. 0 = use scale multiplier.',
    },
    {
      type: 'slider',
      name: 'quality',
      label: 'JPEG quality',
      min: 1,
      max: 100,
      step: 1,
      default: 92,
      hint: '92 gives near-lossless output. Drop to 70–80 for smaller thumbnails.',
    },
    {
      type: 'color-picker',
      name: 'bgColor',
      label: 'Background colour',
      default: '#ffffff',
      hint: 'JPG has no transparency — choose what fills the background',
    },
  ],
  faq: [
    {
      q: 'Are my SVG files uploaded to convert them?',
      a: 'No. The conversion happens in your browser using the <strong>Canvas API</strong>, so <strong>nothing is uploaded</strong> to an unknown server.',
    },
    {
      q: 'What resolution does the JPG come out at?',
      a: 'The output resolution is determined by the <strong>Scale Multiplier</strong> or <strong>Custom Width</strong> field. For example, a 500×500px SVG set to <strong>2× scale</strong> will be exported as a <strong>1000×1000px JPG</strong>. As SVGs are vector graphics, they can be rasterized at <strong>any resolution without any quality loss</strong>. You can use the Custom Width field to specify a particular output size in pixels, for example, for social media or a template.',
    },
    {
      q: 'Why JPG instead of PNG when exporting from SVG?',
      a: 'JPG files are <strong>very small for large rasterized images</strong>. This makes JPG a better choice for things like <strong>blog post thumbnails</strong> or <strong>social media previews</strong>. PNG files are better for images that require a <strong>transparent background</strong>. JPG files <strong>do not support transparency</strong>.',
    },
    {
      q: 'What colour fills the SVG background in the JPG?',
      a: '<strong>White (#ffffff)</strong> is the default color for the background in SVG thumbnails. The <strong>Background color picker</strong> is used to change this for thumbnail SVGs to be displayed in isolation on a <strong>dark page</strong>.',
    },
    {
      q: 'My SVG uses web fonts — will they render correctly in the JPG?',
      a: 'This only applies if the fonts in your SVG are <strong>embedded as base64 data</strong>. SVGs using external fonts (such as Google Fonts or CDN fonts) will typically render these with the <strong>browser\'s fallback font</strong>. <strong>Embed the font</strong> in your SVG or <strong>change the text to outlines</strong> in your design app before converting to SVG.',
    },
  ],
  relatedTools: ['svg-to-png', 'svg-to-webp', 'jpg-to-webp'],
  relatedArticles: [],
  meta: {
    title: 'SVG to JPG Converter — Set Background — ConvertYard',
    description: 'Convert SVG to JPG for blog thumbnails and social images. Set scale, quality, and background colour. Batch convert in your browser — nothing is uploaded.',
  },
}
