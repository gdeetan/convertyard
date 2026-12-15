import { libvipsConvert } from '@/lib/converters/libvips'
import { BmpConversionPreview } from '@/components/image/CompressionPreview'
import type { ToolConfig } from '@/lib/types'

export const config: ToolConfig = {
  slug: 'png-to-bmp',
  title: 'PNG to BMP Converter',
  subtitle: 'Convert PNG to uncompressed BMP for legacy software and game pipelines.',
  bestFor: 'Best for developers and modders who need uncompressed BMP input for legacy Windows tools, game engines, or embedded display drivers.',
  category: 'images',
  accepts: ['image/png'],
  acceptsExt: ['.png'],
  outputExt: '.bmp',
  convertFn: (files, opts, onProgress, onResult) => libvipsConvert(files, 'bmp', opts, onProgress, onResult),
  previewPanel: BmpConversionPreview,

  options: [
    {
      type: 'toggle',
      name: 'stripMetadata',
      label: 'Strip metadata',
      default: true,
      hint: 'BMP does not carry EXIF metadata — this removes it before encoding',
    },
  ],

  faq: [
    {
      q: 'Are my PNG files uploaded to convert them?',
      a: 'No, all processing is done in your browser using WebAssembly. Your files are never sent anywhere.',
    },
    {
      q: 'Why would I convert PNG to BMP?',
      a: 'The only situations I can imagine are: older Windows applications that can only accept BMPs, game modding tools and level editors that want uncompressed textures, industrial machine vision or embedded display drivers that talk to an API that only accepts BMPs, some older workflows related to printing, … If the application accepts PNGs, use PNG.',
    },
    {
      q: 'Why are BMP files so much larger than PNG?',
      a: 'Since a 24-bit BMP is uncompressed (meaning each pixel\'s RGB value is actually stored), a 1920×1080 24-bit BMP will always be approximately 6MB, whereas PNG uses lossy or lossless compression that can result in 50-80% file size reduction depending on the compressibility of your image.',
    },
    {
      q: 'Does BMP support transparency?',
      a: 'You\'re also asking about alpha channels. 32-bit BMPs have alpha channels, but the alpha channel in a 32-bit BMP is not universally supported. If you need to have an alpha channel, stick with PNG.',
    },
    {
      q: 'Can I convert 1,000 PNG files at once?',
      a: 'You can upload multiple files to ConvertYard and it will convert them all simultaneously. None of the files will have to be uploaded since the conversion takes place directly in your browser! Once all of the conversions are complete you will be able to download all of the results as a zip archive!',
    },
  ],

  relatedTools: ['bmp-to-png', 'png-to-jpg', 'jpg-to-bmp', 'compress-image'],
  relatedArticles: [],

  meta: {
    title: 'PNG to BMP for Legacy Software — ConvertYard',
    description:
      'Convert PNG to uncompressed BMP for legacy Windows software and game toolchains. Batch convert locally in your browser — no uploads, no account needed.',
  },
}
