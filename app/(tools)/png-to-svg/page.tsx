'use client'

import Link from 'next/link'
import { ToolShell } from '@/components/tool-shell/tool-shell'
import { config } from '@/content/tools/png-to-svg'

export default function Page() {
  return (
    <ToolShell
      config={config}
      notice={
        <p className="rounded-lg border border-border bg-bg-elevated px-4 py-3 text-sm text-fg-muted">
          Open a PNG file to preview. Adjust the presets and sliders to get the desired results in the preview window. Click &lsquo;convert&rsquo; to convert the file. Note that even after conversion, you can tweak the presets and download the file with the updated changes.
        </p>
      }
      afterHowItWorks={
        <section className="mt-4">
          <h2 className="text-2xl font-semibold text-fg">
            PNG vs SVG &mdash; Differences Explained
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            PNG and SVG images are encoded in very different ways. A PNG image
            is made up of a <strong className="text-fg">grid of pixels</strong>,
            where each pixel has a color value. An SVG image, on the other hand,
            is a{' '}
            <strong className="text-fg">
              collection of instructions to draw the image
            </strong>
            . For example, it could say &ldquo;draw a rectangle over here,&rdquo;
            &ldquo;fill this region with this color,&rdquo; or &ldquo;draw a
            curve from point A to point B.&rdquo; Depending on your needs, one
            of these images may be far better for you than the other.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            Due to how it is encoded, SVG files are{' '}
            <strong className="text-fg">resolution-independent</strong>, which
            means a logo or graphic stored in this format will print well as a
            small graphic on a business card or a large graphic on a billboard.
            PNG files are usually encoded at a fixed size, so when you upscale,
            the graphic or image becomes blurry and develops &ldquo;jagged
            edges.&rdquo; Because of this, designers often keep simpler logos or
            icon designs as SVG files for the web and often need to perform{' '}
            <strong className="text-fg">vectorization or tracing</strong> to
            convert PNG files to SVG files.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            Unfortunately,{' '}
            <strong className="text-fg">lossless tracing is not possible</strong>.
            What the PNG to SVG converter does is analyze the shapes and colors
            of the PNG graphic and map them as SVG paths. This works well with
            graphic files like{' '}
            <strong className="text-fg">logos, icons, or line art</strong> that
            can be traced cleanly. But this will not work for high-resolution
            photographs with lots of detail, or elaborate illustrations with
            lots of colors and complex paths.
          </p>

          <h3 className="mt-10 text-lg font-semibold text-fg">
            Why Convert PNG to SVG
          </h3>

          <p className="mt-4 text-base text-fg-muted">
            There are several reasons to use SVG over other image file types.
            Primarily for <strong className="text-fg">scalability</strong>. If
            you have a logo or icon that will be displayed at various sizes, such
            as a favicon, website header, or printed letterheads, then SVG is
            the best way to ensure it looks as sharp as possible at all sizes
            without having to export at specific resolutions for each.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            In addition, SVG is{' '}
            <strong className="text-fg">
              editable in vector applications
            </strong>{' '}
            like Adobe Illustrator, the free{' '}
            <strong className="text-fg">Inkscape</strong> application, and also
            in <strong className="text-fg">Figma</strong>. If a logo or icon
            consists of only lines and curves, then it can easily be traced in
            any application and then edited afterward in any vector program. This
            is not possible with a PNG. If the original file (AI, EPS, Figma)
            cannot be found anymore and only a PNG file is left, then vectorizing
            this PNG is often the fastest way to{' '}
            <strong className="text-fg">regain an editable master copy</strong>.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            A simple graphic like a logo with solid colors will be very small,
            usually just a{' '}
            <strong className="text-fg">few kilobytes of XML code</strong>, when
            saved in SVG format compared to a high-resolution PNG version of the
            same graphic that would be 50&ndash;200 KB larger.
          </p>

          <h3 className="mt-10 text-lg font-semibold text-fg">Why Keep PNG</h3>

          <p className="mt-4 text-base text-fg-muted">
            PNG is the better option for{' '}
            <strong className="text-fg">
              complex images with lots of detail
            </strong>
            . Tracing lines for complex images would result in a very large file
            that&rsquo;s hard to edit and will not scale well. Another reason to
            keep PNG is that it is{' '}
            <strong className="text-fg">
              supported on virtually all platforms
            </strong>
            : browsers, content management systems, social media, etc.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            While PNG is the better format for complex images, it uses{' '}
            <strong className="text-fg">lossless compression</strong>, meaning
            photographs or complex graphics will be large (maybe over 500 KB).
            You could convert it to a web-friendly format like{' '}
            <Link href="/png-to-jpg" className="underline hover:text-fg">
              JPG
            </Link>
            ,{' '}
            <Link href="/png-to-webp" className="underline hover:text-fg">
              WebP
            </Link>
            , or{' '}
            <Link href="/png-to-avif" className="underline hover:text-fg">
              AVIF
            </Link>
            , if minimizing file size is a high priority.
          </p>

          <h3 className="mt-10 text-lg font-semibold text-fg">Why Keep SVG</h3>

          <p className="mt-4 text-base text-fg-muted">
            Keep an SVG format for{' '}
            <strong className="text-fg">archiving purposes</strong> for graphic
            assets like screenshots, UI mockups, logos, icons, etc. SVG is
            excellent for such tasks, as it traces approximate shapes as long as
            the graphic isn&rsquo;t complex.
          </p>

          <h3 className="mt-10 text-lg font-semibold text-fg">Side-by-side</h3>

          <ul className="mt-4 space-y-2 text-base text-fg-muted">
            <li>
              <strong className="text-fg">Scalability:</strong> SVG can be
              scaled to any size without any quality loss. PNG is a fixed pixel
              size and will get blurry if enlarged.
            </li>
            <li>
              <strong className="text-fg">Best for:</strong> SVG is best for
              logos, icons, and line art. PNG is best for photographs,
              screenshots, and complex illustrations.
            </li>
            <li>
              <strong className="text-fg">Transparency:</strong> Both file
              formats support transparent backgrounds. PNG supports transparency
              via the alpha channel. SVG supports transparent backgrounds for
              shapes by nature of the format.
            </li>
            <li>
              <strong className="text-fg">File size:</strong> SVG files are very
              small for simple graphics, while PNG is very small for photos but
              rather large for simple shapes at high resolution.
            </li>
            <li>
              <strong className="text-fg">Editability:</strong> SVG can be
              edited path by path in any vector editing software. PNG is a flat,
              pixel-based image with no structure to edit.
            </li>
            <li>
              <strong className="text-fg">Compatibility:</strong> PNG is
              compatible with just about everything, whereas SVG is supported by
              modern browsers and most design applications. However, some older
              applications and email clients may refuse to open SVG files or
              even block them.
            </li>
            <li>
              <strong className="text-fg">Conversion fidelity:</strong> PNG to
              SVG conversion is a tracing process and therefore{' '}
              <strong className="text-fg">not 100% perfect</strong>. Simple
              graphics with high contrast, especially simple line art, are
              traced very well. Complex graphics are not traced perfectly.
            </li>
          </ul>
        </section>
      }
    />
  )
}
