'use client'

import Link from 'next/link'
import { ToolShell } from '@/components/tool-shell/tool-shell'
import { config } from '@/content/tools/bmp-to-jpg'

export default function Page() {
  return (
    <ToolShell
      config={config}
      afterHowItWorks={
        <section className="mt-4">
          <p className="mt-4 text-base text-fg-muted">
            <strong className="text-fg">Important Lossless Note:</strong> BMP
            is a <strong className="text-fg">lossless format</strong>, meaning
            the pixels in the image do not degrade (there&rsquo;s no quality
            loss). Converting it to JPG applies{' '}
            <strong className="text-fg">lossy compression</strong>, which means
            some pixels will be degraded, so there will be{' '}
            <strong className="text-fg">quality loss</strong>. How much
            degradation? That would depend on how low the quality setting is,
            but don&rsquo;t worry, you can preview how the images look before
            conversion with the{' '}
            <strong className="text-fg">before-and-after preview</strong>.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            What is BMP?
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            <strong className="text-fg">BMP</strong> (or{' '}
            <strong className="text-fg">Bitmap Image File</strong>) is the OG
            image format that was developed by{' '}
            <strong className="text-fg">Microsoft in the 1980s</strong> for
            Windows. It encodes images with{' '}
            <strong className="text-fg">no compression</strong>, meaning every
            pixel is written exactly as-is, with no quality degradation or
            blurring, which makes BMP photos high-quality but{' '}
            <strong className="text-fg">extremely large</strong>. To give you
            context on the size difference, a{' '}
            <strong className="text-fg">10–20 MB BMP photograph</strong>{' '}
            converted to JPG is around{' '}
            <strong className="text-fg">500 KB</strong>.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            Modern browsers still support this format. The problem is using it
            for the web isn&rsquo;t practical because of its sheer size. For
            example, a{' '}
            <strong className="text-fg">640-pixel photograph</strong> in BMP
            format would be around{' '}
            <strong className="text-fg">799 KB</strong>. Convert it to JPG, and
            it goes down to <strong className="text-fg">82 KB</strong> at 80%
            quality with <strong className="text-fg">no noticeable degradation</strong>.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            What is JPG?
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            <strong className="text-fg">JPG</strong> (or{' '}
            <strong className="text-fg">JPEG</strong>) is also a legacy image
            format, but it was created a{' '}
            <strong className="text-fg">decade after BMP</strong> in the early
            1990s. Unlike BMP, which is lossless, JPG is{' '}
            <strong className="text-fg">lossy</strong>, meaning that as the
            image is encoded, some pixels are degraded (more specifically, lose
            detail), but how much depends on how low you set the quality slider
            and what software you use. But let&rsquo;s say you have a small 799
            KB BMP file; converting it to JPG could shrink it to{' '}
            <strong className="text-fg">80 KB</strong> — a{' '}
            <strong className="text-fg">90% reduction</strong> — saving you
            storage and bandwidth.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            JPG has{' '}
            <strong className="text-fg">universal support</strong>; every
            browser, operating system, image editor, CMS, mobile device, and
            digital camera supports it. It is the{' '}
            <strong className="text-fg">
              default format in almost everything related to a photograph
            </strong>
            . If you&rsquo;re uploading any image to a website, social media
            platform, or sending it as an email, JPG is the preferred option.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            BMP vs JPG — Differences Explained
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            BMP and JPG represent the{' '}
            <strong className="text-fg">
              opposite ends of the image encoding spectrum
            </strong>
            . BMP uses a lossless format, meaning there&rsquo;s no quality
            loss; every pixel is preserved as is, while JPG is lossy, so image
            quality will be degraded when you convert, but between{' '}
            <strong className="text-fg">70 and 90% quality</strong>, there&rsquo;s
            no noticeable difference.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            In most real-world test cases, the quality tradeoff favors the JPG
            format. Even at a quality setting of{' '}
            <strong className="text-fg">80</strong>, the JPG version shows very
            little image quality degradation, and you get the benefit of
            roughly a{' '}
            <strong className="text-fg">90% size reduction</strong>. You can be
            more aggressive going below 70%, but you may see{' '}
            <strong className="text-fg">blockiness</strong> and{' '}
            <strong className="text-fg">color banding</strong>, particularly
            with large{' '}
            <strong className="text-fg">flat color areas</strong>,{' '}
            <strong className="text-fg">gradients</strong>, and{' '}
            <strong className="text-fg">sharp edges</strong>.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            The main reason to keep BMP is if you need a{' '}
            <strong className="text-fg">
              pixel-perfect, unmodified copy of the image
            </strong>{' '}
            — for archival, print production, or software that requires
            uncompressed input. You can also convert your{' '}
            <Link href="/bmp-to-png/" className="underline hover:text-fg">
              BMP to PNG
            </Link>{' '}
            or{' '}
            <Link href="/bmp-to-webp/" className="underline hover:text-fg">
              BMP to WebP
            </Link>{' '}
            if you need a lossless web-friendly format. For everything else —
            web, email, social, storage —{' '}
            <strong className="text-fg">JPG is the right format</strong>. And
            if you ever need to go the other way, use our{' '}
            <Link href="/jpg-to-bmp/" className="underline hover:text-fg">
              JPG to BMP converter
            </Link>
            .
          </p>
        </section>
      }
    />
  )
}
