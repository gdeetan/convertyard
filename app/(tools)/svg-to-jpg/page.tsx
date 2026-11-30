'use client'

import Link from 'next/link'
import { ToolShell } from '@/components/tool-shell/tool-shell'
import { config } from '@/content/tools/svg-to-jpg'

export default function Page() {
  return (
    <ToolShell
      config={config}
      afterHowItWorks={
        <section className="mt-4">
          <h2 className="text-2xl font-semibold text-fg">
            SVG vs JPG &mdash; Differences Explained
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            JPG and SVG are two file types that are based on different
            principles. JPG files are made up of a{' '}
            <strong className="text-fg">grid of pixels</strong> that resemble a
            photograph taken with a camera. The main difference is that SVG
            files contain{' '}
            <strong className="text-fg">commands for encoding the graphic</strong>.
            For example, an SVG file may contain instructions to draw a circle
            at a given position, or to draw a line at a certain point, using a
            certain color, etc. A JPG file consists of pixels that make up the
            photograph.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            Graphics like{' '}
            <strong className="text-fg">logos, line art, and icons</strong> are
            resolution-independent when stored as SVG files, which means that
            they are rendered crisp and clear at any resolution. In contrast,
            JPG files are designed for{' '}
            <strong className="text-fg">high-resolution photographs</strong>,
            like landscape shots and portraits. So, for example, a photograph
            that has been saved as a JPG file would become a very large SVG file
            if you were to try to convert it. Modern alternatives to the JPG
            file are the{' '}
            <Link href="/jpg-to-webp" className="underline hover:text-fg">
              WebP
            </Link>{' '}
            and{' '}
            <Link href="/jpg-to-avif" className="underline hover:text-fg">
              AVIF
            </Link>{' '}
            files, which offer better compression for uploading large numbers of
            photographs on the web. They do suffer from the disadvantage that
            they cannot be scaled up in size without becoming blurry, though.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            One reason to convert an SVG to JPG is to send a logo or icon set
            to a client who may not have the software to open an SVG file. SVG
            files are designed to save these types of graphics and not
            photographs.
          </p>

          <h3 className="mt-10 text-lg font-semibold text-fg">
            Why Convert SVG to JPG
          </h3>

          <p className="mt-4 text-base text-fg-muted">
            The biggest reason for converting is that you&rsquo;re sending it to
            someone who doesn&rsquo;t have access to software that can open SVG
            files.{' '}
            <strong className="text-fg">
              Most email software can&rsquo;t open SVG files.
            </strong>{' '}
            The same issue applies to content management software and social
            media platforms like Facebook or Instagram. You&rsquo;ll run into
            the same issue if you&rsquo;re uploading to a stock image library,
            or your client needs to attach a logo to a PowerPoint presentation.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            Another practical reason is{' '}
            <strong className="text-fg">archiving graphic assets</strong>. An
            SVG file that uses custom fonts or external assets may render
            differently on another computer. Converting such an SVG to JPG,
            however, flattens it so it stays at a fixed size, which everyone
            else then sees.
          </p>

          <h3 className="mt-10 text-lg font-semibold text-fg">
            Why Keep SVG
          </h3>

          <p className="mt-4 text-base text-fg-muted">
            Keep the SVG file if it needs to be resized (e.g., logos for a
            website, app icon, or you need a graphic in different sizes). SVG
            files are{' '}
            <strong className="text-fg">scalable without quality loss</strong>{' '}
            and, because of how they&rsquo;re encoded, have a small file size
            (at least for graphic images).
          </p>

          <p className="mt-4 text-base text-fg-muted">
            Another reason to keep the SVG file is for archiving purposes. You
            can open an SVG file in software like Illustrator or Figma, or even
            open it in a text editor to adjust colors, shapes, and text without
            losing any quality. So long as you keep the{' '}
            <strong className="text-fg">SVG as your master file</strong>, use
            JPG files only when necessary to share with another or when uploaded
            to a specific website or platform.
          </p>

          <h3 className="mt-10 text-lg font-semibold text-fg">Side-by-side</h3>

          <ul className="mt-4 space-y-2 text-base text-fg-muted">
            <li>
              <strong className="text-fg">Scalability:</strong> SVG files are
              scalable to any resolution without quality loss. JPG files consist
              of fixed pixels. If you enlarge it, the output blurs.
            </li>
            <li>
              <strong className="text-fg">Best use:</strong> SVG images are best
              for logos, icons, graphics, and illustrations. JPG images are best
              for photos and images with millions of colors.
            </li>
            <li>
              <strong className="text-fg">Transparency:</strong> SVG supports
              transparent backgrounds. JPG files have a solid background (which
              is white by default).
            </li>
            <li>
              <strong className="text-fg">File size:</strong> SVG files are very
              small for simple graphics but grow with complexity. JPG files are
              usually small and predictable for photos but large for simple
              shapes.
            </li>
            <li>
              <strong className="text-fg">Editability:</strong> SVG can be
              edited as XML (opened with a text editor or even Illustrator)
              element by element. JPG is a flat pixel array with no structure
              that can be edited.
            </li>
            <li>
              <strong className="text-fg">Compatibility:</strong> JPG images are
              supported by{' '}
              <strong className="text-fg">
                all devices, applications, and email clients
              </strong>
              . Support for SVG files is limited and sometimes even blocked by
              older software and email clients.
            </li>
          </ul>
        </section>
      }
    />
  )
}
