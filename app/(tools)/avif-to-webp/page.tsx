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
            One note: using{' '}
            <strong className="text-fg">lossless mode</strong> may result in a{' '}
            <strong className="text-fg">larger file size</strong>, which is a
            trade-off you must consider.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            What is WebP?
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            WebP was developed by <strong className="text-fg">Google</strong>{' '}
            and uses <strong className="text-fg">VP8 compression</strong> (this
            is Google&rsquo;s open-source video codec) and was launched in{' '}
            <strong className="text-fg">2010</strong> with the ambitious goal of
            replacing JPEG, PNG, and GIF on the web.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            The WebP format delivers images that are roughly{' '}
            <strong className="text-fg">25–85% smaller</strong> than the
            comparable JPEG image without sacrificing image quality. One
            advantage it has over JPG is that it supports both{' '}
            <strong className="text-fg">lossy and lossless compression</strong>,{' '}
            <strong className="text-fg">transparency (alpha channel)</strong>,
            and <strong className="text-fg">short animations</strong> — things
            JPEG couldn&rsquo;t do. By 2022, every major browser supported it,
            and it became the de facto modern image format for the web.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            AVIF vs WebP — Differences Explained
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            AVIF and WebP were developed as replacements for JPEG, with more
            efficient image encoding to keep file sizes down while still
            supporting modern features like{' '}
            <strong className="text-fg">alpha transparency</strong>. The
            difference is how each file type compresses the image and how it
            affects quality.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            AVIF was developed around nine years after WebP, using a more
            efficient compression algorithm. At the same quality,{' '}
            <strong className="text-fg">
              AVIF files are 20–50% smaller than WebP
            </strong>
            . When compressing images heavily (like for thumbnails and small
            images), AVIF preserves details that WebP doesn&rsquo;t. This is
            especially important for photographers and designers.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            However, it comes at the cost of{' '}
            <strong className="text-fg">encoding speed</strong>. AVIF encoding
            is approximately{' '}
            <strong className="text-fg">5–10&times; slower than WebP</strong>.
            You won&rsquo;t notice it when converting one file, but it matters
            if you&rsquo;re trying to convert hundreds of images in a browser
            tool — WebP encodes faster than AVIF. If file size is your primary
            concern and your tool supports it, I&rsquo;d still recommend WebP
            for most web usage.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            <strong className="text-fg">
              AVIF is better when you need the best image quality at the
              smallest possible sizes
            </strong>
            , but for bulk conversions when you want faster encoding, go with
            WebP.
          </p>

          <h3 className="mt-10 text-lg font-semibold text-fg">Side-by-side</h3>

          <ul className="mt-4 space-y-2 text-base text-fg-muted">
            <li>
              <strong className="text-fg">File size:</strong> AVIF images are
              roughly <strong className="text-fg">6–35% smaller</strong> than
              comparable WebP images at the same quality (based on my tests). AVIF files are also
              smaller than the equivalent JPEG photograph.
            </li>
            <li>
              <strong className="text-fg">Compression quality:</strong> AVIF is
              better on gradients, skin tones, and fine textures when
              compressing heavily. WebP will have more compression artifacts in
              these situations.
            </li>
            <li>
              <strong className="text-fg">HDR and wide color gamut:</strong>{' '}
              AVIF is optimized for HDR and wide color gamut content, while WebP
              is not.
            </li>
            <li>
              <strong className="text-fg">Transparency:</strong> Both support
              it.
            </li>
            <li>
              <strong className="text-fg">Animation:</strong> AVIF also has
              animation support; however, it&rsquo;s not as widely used as{' '}
              <Link href="/webp-to-avif/" className="underline hover:text-fg">
                WebP animations
              </Link>
              .
            </li>
            <li>
              <strong className="text-fg">Browser support:</strong> Chrome,
              Firefox, and Safari 16+ have native AVIF support, while WebP has
              a bit broader support (AVIF is coming with the next Safari update;
              WebP is supported in Safari 14–15).
            </li>
            <li>
              <strong className="text-fg">Encoding speed:</strong> WebP is
              relatively fast at encoding; AVIF encoding can take a few seconds
              per file.
            </li>
            <li>
              <strong className="text-fg">Software availability:</strong> AVIF
              will become increasingly available as the popularity of web images
              encoded with AVIF increases. Some image editors are not compatible
              with AVIF files because they haven&rsquo;t been updated to support
              it yet.
            </li>
          </ul>
        </section>
      }
    />
  )
}
