import { JpgToSvgPreview } from '@/components/jpg-to-svg/JpgToSvgPreview'
import { jpgToSvgConvert } from '@/lib/converters/jpg-to-svg'
import type { ToolConfig } from '@/lib/types'

export const config: ToolConfig = {
  slug: 'jpg-to-svg',
  title: 'JPG to SVG Converter',
  subtitle: 'Trace logos and icons into scalable SVG paths. Works best on simple, high-contrast art.',
  bestFor: 'Best for converting logos, QR codes, and line art to scalable SVG for web, print, or laser cutting.',
  category: 'images',
  accepts: ['image/jpeg', 'image/png', 'image/webp'],
  acceptsExt: ['.jpg', '.jpeg', '.png', '.webp'],
  outputExt: '.svg',
  convertFn: (files, opts, onProgress, onResult) =>
    jpgToSvgConvert(files, opts, onProgress, onResult),

  previewPanel: JpgToSvgPreview,

  enablePresets: true,

  options: [
    {
      type: 'toggle',
      name: 'color',
      label: 'Color output',
      default: false,
      hint: 'Traces up to 16 colors from the image. Great for colored logos. Turn off for single-color laser cutting or line art.',
    },
    {
      type: 'slider',
      name: 'threshold',
      label: 'Threshold',
      min: 0,
      max: 255,
      step: 1,
      default: 128,
      hint: "Controls what counts as 'dark'. Lower = more paths traced; higher = only the darkest areas. Only applies when Color output is off.",
    },
    {
      type: 'slider',
      name: 'pathomit',
      label: 'Remove specks',
      min: 1,
      max: 20,
      step: 1,
      default: 8,
      hint: 'Removes tiny isolated paths. Increase if output has noise from JPEG compression artifacts.',
    },
  ],

  howItWorks: [
    {
      label: 'Open your image',
      desc: 'Drop a JPG, PNG, or WebP file. Works best on logos, icons, and line art with a white or transparent background.',
    },
    {
      label: 'Adjust the threshold',
      desc: "The threshold controls how dark a pixel must be to become a traced path. 128 works for most high-contrast art.",
    },
    {
      label: 'Click Convert',
      desc: 'The image is binarized and traced entirely in your browser — nothing is uploaded.',
    },
    {
      label: 'Download',
      desc: 'Download your SVG files individually or as a ZIP for batches.',
    },
  ],

  faq: [
    {
      q: 'What is an SVG file?',
      a: 'SVG (Scalable Vector Graphics) is a vector image format made up of paths and shapes rather than pixels. SVG files <strong>scale to any size without losing quality</strong>, can be edited path-by-path in Inkscape or Adobe Illustrator, and are tiny for simple graphics.',
    },
    {
      q: 'What kinds of images work well?',
      a: 'This tool works best with <strong>logos, icons, QR codes, scanned signatures, stamps, and line art</strong>. High contrast is key — a black logo on a white background traces cleanly. Complex illustrations or images with gradients will produce many small paths.',
    },
    {
      q: 'Can I use this for a Glowforge or laser cutter?',
      a: 'Yes. Laser cutters and engravers require SVG vector paths. This tool produces <strong>single-color traced paths</strong> suitable for laser cutting or engraving. Set the threshold to separate the lines you want to cut from the background.',
    },
    {
      q: 'Why does my photo look bad as an SVG?',
      a: "Photos have millions of pixel-level tonal variations. The tracer maps these to <strong>thousands of tiny paths</strong> that don't scale well and produce huge, slow-loading SVG files. This tool is designed for logos and line art, not photographs.",
    },
    {
      q: 'Can I get a colored SVG from a colored logo?',
      a: 'Yes — enable <strong>Color output</strong> in the options. The tracer will sample up to 16 colors from your image and produce a multi-color SVG. For single-color output (e.g., laser cutting), leave Color output off and adjust the Threshold slider.',
    },
    {
      q: 'Are my files uploaded to a server?',
      a: 'No. All tracing and binarization runs <strong>entirely in your browser via JavaScript</strong>. Files never leave your device.',
    },
  ],

  relatedTools: ['png-to-svg', 'jpg-to-png', 'svg-to-png', 'favicon-generator'],
  relatedArticles: [],

  meta: {
    title: 'JPG to SVG Converter - Nothing Uploads',
    description:
      'Convert JPG, PNG, or WebP to SVG in your browser. Traces logos, icons, and laser-cutter art. Batch 1,000+ files — no uploads, no account needed.',
  },
}
