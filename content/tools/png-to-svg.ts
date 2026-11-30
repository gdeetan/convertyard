import { pngToSvgConvert } from '@/lib/converters/png-to-svg-convert'
import { PngToSvgPresetBar } from '@/components/png-to-svg/png-to-svg-presets'
import { PngToSvgPreview } from '@/components/png-to-svg/png-to-svg-preview'
import { PngToSvgReviewPanel } from '@/components/png-to-svg/png-to-svg-review'
import type { ToolConfig } from '@/lib/types'

export const config: ToolConfig = {
  slug: 'png-to-svg',
  title: 'PNG to SVG Converter',
  subtitle: 'Trace PNG logos and icons into scalable SVG paths. Works on simple, high-contrast art.',
  bestFor: 'Best for graphic artists who need to convert their PNG logo to a scalable SVG format.',
  category: 'images',
  accepts: ['image/png'],
  acceptsExt: ['.png'],
  outputExt: '.svg',
  convertFn: (files, opts, onProgress, onResult) => pngToSvgConvert(files, opts, onProgress, onResult),
  enablePresets: true,
  interactivePanel: PngToSvgPresetBar,
  previewPanel: PngToSvgPreview,
  reviewPanel: PngToSvgReviewPanel,

  limitationNote: {
    summary: 'Best on simple, high-contrast images',
    body: 'Vectorisation works well on logos, icons, line art, QR codes, and signatures. Photographs and complex illustrations produce high-complexity SVGs with many tiny paths — not suitable for web use. For clean results, use images with clear, distinct edges.',
  },

  howItWorks: [
    {
      label: 'Open the PNG file you want to convert',
      desc: 'You can open multiple files, but keep it to 5 files max so your computer doesn’t bog down.',
    },
    {
      label: 'Choose a preset',
      desc: 'Adjust the number of colors, minimum path size, line threshold, and blur before trace options.',
    },
    {
      label: 'Click ‘convert’',
      desc: 'Transform the PNG to an SVG file. You can still edit the converted file after clicking ‘convert’ until you’re happy with the result.',
    },
    {
      label: 'Download',
      desc: 'Download files individually or all at once through a ZIP file.',
    },
  ],


  options: [
    {
      type: 'slider',
      name: 'numberofcolors',
      label: 'Number of colours',
      min: 2,
      max: 64,
      step: 2,
      default: 16,
      hint: 'Fewer colours = simpler SVG. Logos: 4–8. Illustrations: up to 64. Higher is slower and makes larger files.',
    },
    {
      type: 'slider',
      name: 'pathomit',
      label: 'Minimum path size',
      min: 1,
      max: 32,
      step: 1,
      default: 8,
      hint: 'Ignores paths smaller than this pixel area. Higher = cleaner output, fewer details.',
    },
    {
      type: 'slider',
      name: 'ltres',
      label: 'Line threshold',
      min: 0.1,
      max: 5,
      step: 0.1,
      default: 1,
      hint: 'Higher = straighter lines, fewer nodes. Lower = more accurate curves.',
    },
    {
      type: 'radio',
      name: 'blurradius',
      label: 'Blur before trace',
      default: 'off',
      choices: [
        { value: 'off', label: 'Off' },
        { value: 'low', label: 'Low' },
        { value: 'medium', label: 'Medium' },
      ],
      conditionalHints: {
        off: 'Best for already-clean logos.',
        low: 'Softens anti-aliased edges a little.',
        medium: 'Stronger cleanup on noisy or compressed PNGs.',
      },
    },
    {
      type: 'radio',
      name: 'edgesmoothing',
      label: 'Edge smoothing',
      default: 'off',
      choices: [
        { value: 'off', label: 'Off' },
        { value: 'low', label: 'Low' },
        { value: 'medium', label: 'Medium' },
        { value: 'high', label: 'High' },
      ],
      conditionalHints: {
        off: 'No smoothing — traces the PNG at native resolution.',
        low: 'Snaps edge pixels, filters noise, and optimizes the SVG output. Same size.',
        medium: 'Also runs a median filter and 2× resolution trace for smoother curves.',
        high: 'Aggressive edge snap, 2× resolution, and stronger curve fitting. Best for jagged logos.',
      },
    },
  ],

  faq: [
    {
      q: 'Are my PNG files uploaded so I can convert them?',
      a: 'No, it <strong>runs within your browser via JavaScript</strong>. You don\'t send any files off. It\'s <strong>safe to use for your clients</strong>.',
    },
    {
      q: 'Is PNG-to-SVG conversion lossless?',
      a: 'No, the <strong>Vectorization tool</strong> creates SVGs by <strong>tracing a raster PNG</strong> (a screenshot or simple image). <strong>Logos with simple colors and icons work well</strong>. However, complex pictures with fine details will result in huge, ugly SVGs consisting of <strong>thousands of small paths</strong>, which are not really useful for web or print design.',
    },
    {
      q: 'Why does my vectorized logo have rough or jagged edges?',
      a: 'PNG uses <strong>anti-aliasing</strong> on the edges, making the edge pixels partially transparent, thus making the outlines look somewhat rough. Turning on the <strong>Edge smoothing</strong> option makes the tracer snap these <strong>partial-alpha edge pixels</strong> to fully opaque or fully transparent (black or white). Medium and High quality also trace at <strong>2× resolution</strong> to help trace smoother curves. You can also tweak the tracing by increasing the <strong>Line threshold</strong> slider and decreasing the <strong>Number of colors</strong>.',
    },
    {
      q: 'Will it vectorize a photo?',
      a: 'I have tested this with a variety of images: <strong>logos, icons, line drawings, QR codes, scanned signatures</strong>. Photos will attempt to trace the image but result in <strong>thousands of very small colored paths</strong> all trying to draw the same image\'s pixels. Such traced images are <strong>not very useful and generally not scalable</strong>.',
    },
    {
      q: 'Is the output SVG editable in Inkscape or a vector editor?',
      a: 'Yes. What you get is <strong>standard SVG path data</strong>. However, a complex tracing of a thousand or more very small, differently colored lines will result in <strong>thousands of very small paths</strong> that can be tedious to edit. <strong>Simplifying the original image before tracing</strong> will, in general, result in much easier-to-edit SVGs with fewer paths.',
    },
  ],


  relatedTools: ['svg-to-png', 'png-to-jpg', 'favicon-generator'],
  relatedArticles: [],

  meta: {
    title: 'Convert PNG to SVG for Free',
    description: 'Transform your PNG files into a scalable SVG vector for free without uploading to a server. No signup, no paywall, no conversion limits.',
  },
}
