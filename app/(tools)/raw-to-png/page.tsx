'use client'

import Link from 'next/link'
import { ToolShell } from '@/components/tool-shell/tool-shell'
import { config } from '@/content/tools/raw-to-png'

export default function Page() {
  return (
    <ToolShell
      config={config}
      afterHowItWorks={
        <section className="mt-4">
          <p className="mt-4 text-base text-fg-muted">
            <strong className="text-fg">Important note:</strong> This tool
            supports most major camera RAW formats:{' '}
            <strong className="text-fg">
              DNG, CR2, CR3 (Canon), NEF, NRW (Nikon), ARW (Sony), RAF (Fuji),
              ORF (Olympus), RW2 (Panasonic), PEF (Pentax), X3F (Sigma), and
              SRW (Samsung)
            </strong>
            . If your file is rejected, it may use a compressed RAW variant not
            covered by LibRaw. In that case, export it as DNG first using{' '}
            <strong className="text-fg">Adobe DNG Converter</strong> (free),
            Lightroom, or your camera&rsquo;s software, then drop the DNG here.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            Why Convert RAW to PNG?
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            RAW files aren&rsquo;t supported outside dedicated photo software.
            Browsers, messaging apps, social media platforms, and most design
            tools can&rsquo;t open CR2, NEF, ARW, RAF, or DNG directly.
            Converting to PNG gives you a{' '}
            <strong className="text-fg">file that works with most software and platforms</strong>{' '}
            without paying a monthly fee for Lightroom or Photoshop. Another
            benefit of PNG is that it is{' '}
            <strong className="text-fg">lossless</strong>, so you don&rsquo;t
            lose any pixel data compared to a lossy format like{' '}
            <Link href="/png-to-jpg/" className="underline hover:text-fg">
              JPG
            </Link>
            . This matters if you plan on using the file for editing later on.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            Some reasons to convert from RAW to PNG include{' '}
            <strong className="text-fg">
              sharing photos with clients who don&rsquo;t have software that can
              read RAW files, importing images into tools that aren&rsquo;t
              compatible with DNG but are compatible with PNG, archiving
              processed photos in a lossless format, and prepping assets to
              upload on the web or for print
            </strong>
            . If you need a much smaller file, you can convert to PNG, then
            convert to a more efficient format like{' '}
            <Link href="/png-to-webp/" className="underline hover:text-fg">
              WebP
            </Link>{' '}
            or{' '}
            <Link href="/png-to-avif/" className="underline hover:text-fg">
              AVIF
            </Link>
            .
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            What is RAW?
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            A <strong className="text-fg">RAW file</strong> is the unprocessed
            data that is sent from a camera&rsquo;s digital sensor; no
            modifications such as{' '}
            <strong className="text-fg">
              white balance, sharpening, or data compression
            </strong>{' '}
            have been made. All information, or &ldquo;photons,&rdquo; captured
            by the sensor is written to the file, giving photographers{' '}
            <strong className="text-fg">ultimate flexibility when editing</strong>.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            One major drawback is that RAW files are{' '}
            <strong className="text-fg">large and uncompressed</strong>. For
            example, a 24-megapixel RAW file is typically{' '}
            <strong className="text-fg">24–45 MB</strong>, not something you
            could upload and post online without compressing and converting to a
            web-friendly format. RAW files are also proprietary
            and differ by camera manufacturer (e.g.,{' '}
            <strong className="text-fg">
              Canon CR2, CR3; Nikon NEF; Sony ARW; Fuji RAF
            </strong>
            ), so they&rsquo;re only reliably readable by software that has the
            respective file decoders. There&rsquo;s Adobe&rsquo;s own open file
            format for RAW, called{' '}
            <strong className="text-fg">DNG (Digital Negative)</strong>, that&rsquo;s
            supported by most vendors, and this tool accepts DNG files.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            What is PNG?
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            PNG is an open-source image format that was introduced in{' '}
            <strong className="text-fg">1996</strong> as a free alternative to
            GIF. Unlike{' '}
            <Link href="/png-to-jpg/" className="underline hover:text-fg">
              JPEG
            </Link>
            , PNG is a{' '}
            <strong className="text-fg">lossless format</strong>, meaning there
            is <strong className="text-fg">no pixel loss</strong> during
            conversion and quality is maintained even if you save it again and
            again, making it ideal for graphic assets. PNG files also have an{' '}
            <strong className="text-fg">alpha channel</strong>, allowing for
            transparency. PNG is great for{' '}
            <strong className="text-fg">logos, UI screens</strong>, and anything
            else that needs to look good with a transparent background.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            PNG is supported on{' '}
            <strong className="text-fg">
              nearly every device, operating system, design tool, content
              management system, and website
            </strong>
            . On a Mac, taking a screenshot saves as a PNG. Photographers might
            find PNG useful too, as it&rsquo;s a lossless format, meaning no
            quality is lost as it might be with{' '}
            <Link href="/png-to-jpg/" className="underline hover:text-fg">
              JPEG
            </Link>
            .{' '}
            <Link href="/tiff-to-png/" className="underline hover:text-fg">
              TIFF
            </Link>{' '}
            is also lossless, but not all tools handle TIFF consistently.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-fg">
            RAW vs PNG — Differences Explained
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            RAW and PNG files serve different purposes. The RAW format records
            what the camera sensors see when you snap that photo — it lets users
            adjust settings like exposure in a program like Lightroom. In
            comparison, PNG is a{' '}
            <strong className="text-fg">delivery format</strong>: an already
            compressed, processed image that you can upload or open anywhere.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            The biggest difference is{' '}
            <strong className="text-fg">editability</strong>. A RAW file
            contains all the data captured by your camera&rsquo;s sensor along
            with metadata that lets you adjust things like{' '}
            <strong className="text-fg">
              exposure, white balance, and tone in post-production
            </strong>{' '}
            — a versatile file that lets you adjust the photo without affecting
            its underlying data. On the other hand, a PNG is a{' '}
            <strong className="text-fg">
              completely finalized, locked-down image
            </strong>{' '}
            that&rsquo;s been through all the stages of image production. When
            you convert from a RAW to a PNG without working on your RAW file at
            all, you&rsquo;re essentially just replicating what your camera
            produced, with no options to revisit any settings or make changes.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            In terms of{' '}
            <strong className="text-fg">size</strong>, a 24-megapixel camera
            RAW file could be upwards of{' '}
            <strong className="text-fg">30 MB</strong>, whereas a
            24-megapixel PNG could be anywhere from{' '}
            <strong className="text-fg">10–20 MB</strong>.{' '}
            <Link href="/png-to-jpg/" className="underline hover:text-fg">
              JPG
            </Link>{' '}
            compression could get the file down to around{' '}
            <strong className="text-fg">5–8 MB</strong> (though this does
            utilize <strong className="text-fg">lossy compression</strong>,
            meaning there is pixel loss). If further compression is needed, the
            file could be{' '}
            <Link href="/image-resizer/" className="underline hover:text-fg">
              resized
            </Link>{' '}
            or converted to a more efficient format like{' '}
            <Link href="/png-to-webp/" className="underline hover:text-fg">
              WebP
            </Link>{' '}
            or{' '}
            <Link href="/png-to-avif/" className="underline hover:text-fg">
              AVIF
            </Link>
            .
          </p>

          <p className="mt-4 text-base text-fg-muted">
            The major advantage of PNG over RAW files is that PNG can be opened
            with basically{' '}
            <strong className="text-fg">
              any web browser or application
            </strong>{' '}
            to view images, whereas RAW files can only be opened with special
            RAW image viewer software.
          </p>
        </section>
      }
    />
  )
}
