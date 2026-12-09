'use client'

import Link from 'next/link'
import { ToolShell } from '@/components/tool-shell/tool-shell'
import { config } from '@/content/tools/bmp-to-png'

export default function Page() {
  return (
    <ToolShell
      config={config}
      afterHowItWorks={
        <section className="mt-4">
          <p className="mt-4 text-base text-fg-muted">
            <strong className="text-fg">Important Lossless Note:</strong>{' '}
            <strong className="text-fg">BMP and PNG are both lossless formats</strong>,
            so conversion doesn&rsquo;t lose any quality. But{' '}
            <strong className="text-fg">PNG files are usually smaller than BMP files</strong>{' '}
            with almost no quality loss. How much smaller can PNG files be? Based
            on my tests, you&rsquo;ll get the most benefit from line graphics,
            icons, anything that has{' '}
            <strong className="text-fg">sharp lines or text</strong> — up to{' '}
            <strong className="text-fg">90% file size reduction</strong>.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            What is BMP?
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            <strong className="text-fg">BMP</strong> (or{' '}
            <strong className="text-fg">Bitmap Image File</strong>) is an
            old-school image format created by{' '}
            <strong className="text-fg">Microsoft</strong> way back in the{' '}
            <strong className="text-fg">1980s</strong> for Windows, long before
            the internet became mainstream. It encodes images with{' '}
            <strong className="text-fg">zero compression</strong>, meaning every
            pixel is written as-is without any blurring, making BMP photographs
            high-quality but large. To give you context, a{' '}
            <strong className="text-fg">10 MB icon</strong> converted to PNG will
            reduce the file size by{' '}
            <strong className="text-fg">96% (or 477 KB)</strong> without any
            visual degradation since it&rsquo;s{' '}
            <strong className="text-fg">lossless</strong>.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            Even though it&rsquo;s considered a legacy format, most browsers
            support it, but it isn&rsquo;t practical to use — especially for
            large image galleries — because of the bloat. That example is one
            case study of why converting a BMP to PNG can save you{' '}
            <strong className="text-fg">bandwidth and storage</strong> if you
            want to keep high-quality visual assets online or even locally.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            What is PNG?
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            <strong className="text-fg">PNG</strong>, or{' '}
            <strong className="text-fg">Portable Network Graphics</strong>, is
            an open-source image file format created in{' '}
            <strong className="text-fg">1996</strong> as a replacement for GIF.
            Like BMP, PNG is a{' '}
            <strong className="text-fg">lossless image file</strong>, meaning
            the pixels are not changed in any way when opening or saving a PNG
            file. However, unlike BMP, PNG uses{' '}
            <strong className="text-fg">lossless compression</strong> to shrink
            the file size. Depending on the type of image, PNG compression may
            reduce the file size significantly. Another advantage PNG has over
            BMP is{' '}
            <strong className="text-fg">
              alpha channel (transparency) support
            </strong>
            . Because of this, PNG files are commonly used for{' '}
            <strong className="text-fg">
              logos, icons, screenshots, and UI mockup files
            </strong>
            .
          </p>

          <p className="mt-4 text-base text-fg-muted">
            PNG is supported by{' '}
            <strong className="text-fg">every platform</strong>, including
            operating systems, image editors, content management systems (CMS),
            design tools, and of course web browsers. When you take a screenshot
            on a Mac, it&rsquo;s saved as a PNG by default. So if you&rsquo;re
            sharing diagrams, mockups, or any kind of image with text and sharp
            edges, PNG is the way to go — it&rsquo;s backed by every platform,
            so you can rest assured it&rsquo;ll look great no matter what.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            BMP vs PNG — Differences Explained
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            While BMP and PNG are{' '}
            <strong className="text-fg">lossless formats</strong>, that&rsquo;s
            probably the only similarity.{' '}
            <strong className="text-fg">BMP stores pixels raw</strong>, without
            compression — that&rsquo;s why these files are extremely large. PNG
            files have{' '}
            <strong className="text-fg">lossless compression</strong>, so file
            sizes are smaller, but without any visual degradation. So converting
            BMP files to PNG is a{' '}
            <strong className="text-fg">pure size optimization</strong>, and not
            a quality tradeoff.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            One key difference is in their handling of alpha channels. PNG
            supports full{' '}
            <strong className="text-fg">8-bit alpha channels</strong> (meaning
            they can indicate the level of transparency at each pixel, allowing
            for more sophisticated compositing with other images), whereas BMP
            does not support alpha channels and is{' '}
            <strong className="text-fg">always opaque</strong>. This makes PNG
            superior for images with layered content (such as an icon sitting
            atop another image) and BMP more suited to screenshots, diagrams,
            etc., where large areas of solid color make for efficient PNG
            compression — PNG can be{' '}
            <strong className="text-fg">5–10x smaller</strong> than a BMP of
            the same screenshot.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            One reason to keep the BMP format is if you&rsquo;re working with
            legacy software that needs uncompressed input, or if you need raw
            pixel access to image processing pipelines. But for everything else
            — uploading assets to the web, working with design tools, sending
            email, or archiving — PNG will offer the same{' '}
            <strong className="text-fg">pixel-perfect quality</strong> without
            the excessive file size bloat. If you need smaller files but
            don&rsquo;t need lossless quality, you can convert BMP files to{' '}
            <Link href="/bmp-to-jpg/" className="underline hover:text-fg">
              JPG
            </Link>
            ,{' '}
            <Link href="/bmp-to-avif/" className="underline hover:text-fg">
              AVIF
            </Link>
            , or{' '}
            <Link href="/bmp-to-webp/" className="underline hover:text-fg">
              WebP
            </Link>{' '}
            instead. If you need to go the other way, try our{' '}
            <Link href="/png-to-bmp/" className="underline hover:text-fg">
              PNG to BMP converter
            </Link>
            .
          </p>
        </section>
      }
    />
  )
}
