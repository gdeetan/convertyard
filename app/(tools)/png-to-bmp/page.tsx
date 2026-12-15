'use client'

import Link from 'next/link'
import { ToolShell } from '@/components/tool-shell/tool-shell'
import { config } from '@/content/tools/png-to-bmp'

export default function Page() {
  return (
    <ToolShell
      config={config}
      afterHowItWorks={
        <section className="mt-4">
          <p className="mt-4 text-base text-fg-muted">
            <strong className="text-fg">Important note:</strong> Because BMP was
            developed in the 1980s, it uses a simpler encoding method and is an{' '}
            <strong className="text-fg">uncompressed format</strong>. For
            example, a 1920 x 1080 pixel PNG file, which is approximately 500
            KB, will become around{' '}
            <strong className="text-fg">6 MB when converted to BMP</strong>. You
            might convert to BMP if you need it for your workflow.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            Why Convert to BMP?
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            One reason to convert to BMP is if your software requires it to open
            the image, or if your workflow requires it. That simple encoding
            algorithm is BMP&rsquo;s one advantage: since it isn&rsquo;t
            compressed, there&rsquo;s{' '}
            <strong className="text-fg">no special decoder required</strong> to
            uncompress it. If the software you are using is compatible with PNG,
            don&rsquo;t bother converting it to BMP. Legacy software includes:{' '}
            <strong className="text-fg">
              game modding tools, level editors, machine vision systems, embedded
              display drivers, and certain print shop applications
            </strong>
            . If you&rsquo;re working with a JPG source instead, try our{' '}
            <Link href="/jpg-to-bmp/" className="underline hover:text-fg">
              JPG to BMP converter
            </Link>
            .
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            What is PNG?
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            <strong className="text-fg">PNG</strong> (or{' '}
            <strong className="text-fg">Portable Network Graphics</strong>) was
            released in <strong className="text-fg">1996</strong> as an
            open-source replacement for the GIF format. It has{' '}
            <strong className="text-fg">lossless compression</strong>, meaning
            every pixel is preserved and there is no quality loss, but it is also
            encoded more efficiently than BMP, so the resulting file takes up
            less space. Another advantage is that it supports{' '}
            <strong className="text-fg">
              full alpha channels (or transparency)
            </strong>
            , so it&rsquo;s the default standard for graphic assets like logos,
            icons, screenshots, or User Interface layouts that may require a
            transparent background.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            Since it has been around for over four decades, PNG has{' '}
            <strong className="text-fg">near universal support</strong> from
            different platforms, including browsers, operating systems, design
            tools, and Content Management Systems. If you take a screenshot on
            your Mac, it is saved in PNG by default.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            What is BMP?
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            <strong className="text-fg">BMP</strong> (or{' '}
            <strong className="text-fg">Bitmap Image File</strong>) was created
            by <strong className="text-fg">Microsoft</strong> and released in
            the <strong className="text-fg">1980s</strong> for the Windows
            operating system. It&rsquo;s one of the oldest image formats and
            stores raw RGB data with{' '}
            <strong className="text-fg">zero compression</strong>, making the
            file output large, but one advantage is that it is easy to decode.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            However, BMP doesn&rsquo;t support an alpha channel in its standard
            24-bit configuration, though a 32-bit format technically allows it.
            Application support isn&rsquo;t universal. Take note that{' '}
            <strong className="text-fg">
              EXIF, color profiles, and other embedded data
            </strong>{' '}
            are removed upon conversion.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            PNG vs BMP — Differences Explained
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            While PNG and BMP are{' '}
            <strong className="text-fg">lossless formats</strong>, they serve at
            opposite ends of the spectrum. PNG focuses on{' '}
            <strong className="text-fg">efficiency</strong> since it is
            losslessly compressed, while BMP stores pixels raw and focuses on{' '}
            <strong className="text-fg">simplicity</strong> — there&rsquo;s no
            compression, so it&rsquo;s easier to decode. Converting to BMP makes
            sense if you&rsquo;re using legacy software that requires this
            format.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            The primary difference is{' '}
            <strong className="text-fg">size</strong>. A PNG screenshot may be
            around 300 KB, and converting it to BMP will produce an image around{' '}
            <strong className="text-fg">5 to 8 MB</strong>. If you&rsquo;re
            uploading an image to a website, that is impractical since it will
            eat up{' '}
            <strong className="text-fg">storage and bandwidth</strong>. If you
            need a smaller file for the web, use our{' '}
            <Link href="/compress-image/" className="underline hover:text-fg">
              image compressor
            </Link>{' '}
            instead. But for a legacy tool that can only read BMP files, size
            will not matter.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            <strong className="text-fg">Transparency</strong> is another
            difference. If you want transparent images, do not use BMP. BMP does
            not support alpha transparency, so when you convert a PNG to BMP,{' '}
            <strong className="text-fg">
              the alpha information is discarded
            </strong>{' '}
            and the{' '}
            <strong className="text-fg">background is set to white</strong>.
            PNG, on the other hand, can store{' '}
            <strong className="text-fg">alpha information per pixel</strong>{' '}
            (8-bit alpha channel), which gives nice anti-aliased edges on
            transparent areas. If you need to go the other way, try our{' '}
            <Link href="/bmp-to-png/" className="underline hover:text-fg">
              BMP to PNG converter
            </Link>
            .
          </p>
        </section>
      }
    />
  )
}
