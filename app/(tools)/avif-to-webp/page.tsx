'use client'

import Link from 'next/link'
import { ToolShell } from '@/components/tool-shell/tool-shell'
import { config } from '@/content/tools/avif-to-webp'

export default function Page() {
  return (
    <ToolShell
      config={config}
      afterHowItWorks={
        <section className="mt-4">
          <p className="mt-4 text-base text-fg-muted">
            Important note: choosing the{' '}
            <strong className="text-fg">lossless mode</strong> may result in a{' '}
            <strong className="text-fg">larger file size</strong>, which is a
            trade-off you must consider.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            What is AVIF?
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            <strong className="text-fg">AVIF</strong> (or{' '}
            <strong className="text-fg">AV1 Image File Format</strong>) was
            released in <strong className="text-fg">2019</strong> by the{' '}
            <strong className="text-fg">Alliance for Open Media</strong>{' '}
            (founded by Google, Apple, Microsoft, Mozilla, Netflix, Amazon,
            Intel — basically the major tech companies) and is aimed at
            creating an image format that has{' '}
            <strong className="text-fg">modern features</strong>{' '}
            (alpha-transparency, HDR, etc.) without the bloat (much smaller
            than a comparable JPG format).
          </p>

          <p className="mt-4 text-base text-fg-muted">
            Based on my tests, AVIF offers{' '}
            <strong className="text-fg">better compression than WebP</strong>{' '}
            (between <strong className="text-fg">6 and 35%</strong>, depending
            on the quality setting), plus{' '}
            <strong className="text-fg">transparency</strong>,{' '}
            <strong className="text-fg">HDR</strong>,{' '}
            <strong className="text-fg">wider color gamuts</strong>, and{' '}
            <strong className="text-fg">lossless mode</strong>. This format has
            slowly gained browser support, such as Chrome, Firefox, and Safari.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            WebP vs AVIF — Differences Explained
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            WebP and AVIF are{' '}
            <strong className="text-fg">next-generation image formats</strong>{' '}
            that offer better compression than a legacy JPG file. While both
            are excellent at image compression, there are several differences
            that you should note.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            <strong className="text-fg">Google</strong> developed and released{' '}
            <strong className="text-fg">WebP in 2010</strong>, and it has been
            the benchmark for modern image compression for over a decade. It
            offers the best of both worlds. It{' '}
            <strong className="text-fg">encodes quickly</strong> and offers
            better compression than the JPG format (between{' '}
            <strong className="text-fg">25% and 80%</strong>). And since
            it&rsquo;s been out there for over a decade, it has{' '}
            <strong className="text-fg">
              universal support across different browsers, image editors, and
              Content Management Systems (CMS)
            </strong>
            . If you want the best compatibility while still getting maximum
            compression, then WebP is the obvious choice.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            AVIF was released{' '}
            <strong className="text-fg">9 years after WebP</strong> and offers
            better compression compared to WebP thanks to its enhancements. For
            comparable images,{' '}
            <strong className="text-fg">
              AVIF can be 6 to 35% smaller than a WebP
            </strong>{' '}
            depending on the quality settings. There isn&rsquo;t much
            difference in image quality, but it&rsquo;s more evident in photos
            with lots of{' '}
            <strong className="text-fg">
              gradients, skin tones, and texture details
            </strong>{' '}
            if you compress it aggressively (meaning you lower the quality
            below 50 or 60%). AVIF supports several enhancements over WebP,
            including <strong className="text-fg">HDR support</strong> and{' '}
            <strong className="text-fg">wide color gamut</strong>.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            While AVIF can encode smaller images compared to WebP, the{' '}
            <strong className="text-fg">encoding process will take longer</strong>
            . This could be the deciding factor if you&rsquo;re in a time
            crunch. For smaller batches of images under 50, that shouldn&rsquo;t
            be an issue, but if you&rsquo;re working with{' '}
            <strong className="text-fg">hundreds of images</strong>, it will
            take much longer to finish the conversion.
          </p>

          <h3 className="mt-10 text-lg font-semibold text-fg">Side-by-side</h3>

          <ul className="mt-4 space-y-2 text-base text-fg-muted">
            <li>
              <strong className="text-fg">File size:</strong> Generally around{' '}
              <strong className="text-fg">6–35% smaller than WebP</strong>{' '}
              (depending on the quality you choose). Significantly smaller than
              JPEG.
            </li>
            <li>
              <strong className="text-fg">Compression quality:</strong> AVIF
              holds up a bit better (less{' '}
              <strong className="text-fg">blockiness</strong>,{' '}
              <strong className="text-fg">ringing</strong>, etc.), especially
              when compressing{' '}
              <strong className="text-fg">skin tones</strong>,{' '}
              <strong className="text-fg">fine textures</strong>, and{' '}
              <strong className="text-fg">gradient images</strong> at higher
              compression settings.
            </li>
            <li>
              <strong className="text-fg">HDR and wide color gamut:</strong>{' '}
              AVIF can capture{' '}
              <strong className="text-fg">HDR</strong> and{' '}
              <strong className="text-fg">wide color gamut</strong> images,
              while WebP tops out at{' '}
              <strong className="text-fg">8-bit per channel</strong> and the{' '}
              <strong className="text-fg">sRGB color space</strong>.
            </li>
            <li>
              <strong className="text-fg">Transparency:</strong> Both formats
              support <strong className="text-fg">alpha transparency</strong>.
            </li>
            <li>
              <strong className="text-fg">Animation:</strong>{' '}
              <Link href="/webp-to-avif/" className="underline hover:text-fg">
                WebP
              </Link>{' '}
              has broader support for animations, as AVIF lacks substantial
              adoption in many image editing software. WebP is currently{' '}
              <strong className="text-fg">
                more suitable for animations
              </strong>{' '}
              in most use cases.
            </li>
            <li>
              <strong className="text-fg">Browser support:</strong> WebP is
              supported in all modern browsers (from{' '}
              <strong className="text-fg">Chrome 23</strong>,{' '}
              <strong className="text-fg">Firefox 65</strong>,{' '}
              <strong className="text-fg">Safari 14</strong>), while AVIF
              support in Chrome, Firefox, and Safari is limited to versions{' '}
              <strong className="text-fg">85</strong>,{' '}
              <strong className="text-fg">93</strong>, and{' '}
              <strong className="text-fg">16</strong>, respectively.
            </li>
            <li>
              <strong className="text-fg">Encoding speed:</strong> WebP images
              are <strong className="text-fg">faster to encode</strong> than
              AVIF, which can be{' '}
              <strong className="text-fg">computationally expensive</strong> and
              take a few seconds or more to encode a single image (this can
              become an issue if you&rsquo;re working with{' '}
              <strong className="text-fg">
                server-side pipelines or converting batches of 500 or more
                high-resolution images
              </strong>
              ).
            </li>
            <li>
              <strong className="text-fg">Software support:</strong> WebP has{' '}
              <strong className="text-fg">wide support</strong> in image editing
              and content management software. AVIF support is getting there,
              but it still has some ways to go before it is{' '}
              <strong className="text-fg">universally supported</strong> like
              WebP is.
            </li>
          </ul>
        </section>
      }
    />
  )
}
