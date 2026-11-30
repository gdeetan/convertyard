import { icoToPng } from '@/lib/converters/ico'
import type { ToolConfig } from '@/lib/types'

export const config: ToolConfig = {
  slug: 'ico-to-png',
  title: 'ICO to PNG Converter',
  subtitle: 'Extract every embedded PNG from an ICO file — 16×16 through 256×256. No upload, no software needed.',
  bestFor: 'Best for designers and developers who need to extract a high-resolution PNG from a Windows .ico file.',
  category: 'images',
  accepts: ['image/x-icon', 'image/vnd.microsoft.icon'],
  acceptsExt: ['.ico'],
  outputExt: '.png',
  convertFn: (files, opts, onProgress, onResult) => icoToPng(files, opts, onProgress, onResult),

  faq: [
    {
      q: 'Which size does this extract from the ICO?',
      a: 'It extracts the <strong>largest available size</strong>. ICO files are containers that hold several resolutions (16×16, 32×32, 48×48, 64×64, 128×128), and this tool always selects the <strong>highest available resolution</strong>, which can then be edited or rescaled as desired.',
    },
    {
      q: 'Why would I convert an ICO to PNG?',
      a: 'Common reasons to use this tool: You are editing an icon in <strong>Photoshop, Figma, Sketch</strong>, or another tool that does not support ICO; You are using a <strong>Windows application icon as a web icon</strong>; You are looking for the <strong>highest resolution version of an icon</strong> to print or use at large sizes; You have extracted a company logo from a <strong>.exe file</strong> and would like to edit a PNG version of it.',
    },
    {
      q: 'Can I batch convert ICO files?',
      a: 'Yes, you can add <strong>as many .ico files as you need</strong>. Each .ico file will be converted to one PNG file. The <strong>largest size</strong> from the different images in the ICO file will be chosen for the PNG file. All resulting files can be <strong>downloaded as a ZIP file</strong>.',
    },
    {
      q: 'What if my ICO file contains BMP data instead of PNG?',
      a: '<strong>BMP-formatted ICO files are supported</strong> and converted to PNG automatically using the browser\'s built-in <strong>canvas renderer</strong> for the conversion. So, the output will always be <strong>valid PNG files</strong>, even if the input ICO file was created with BMP images.',
    },
    {
      q: 'Are my files uploaded to a server?',
      a: 'No. <strong>Everything runs in your browser</strong>. Your .ico files <strong>never leave your device</strong>.',
    },
  ],

  relatedTools: ['png-to-ico', 'image-resizer', 'png-to-webp', 'compress-image'],
  relatedArticles: ['how-browser-based-file-conversion-works', 'compress-images-without-losing-quality'],

  meta: {
    title: 'ICO to PNG Converter — ConvertYard',
    description:
      'Extract PNG from ICO files in your browser. Gets the largest size from multi-resolution .ico containers. Batch convert 1,000 ICOs — no upload.',
  },
}
