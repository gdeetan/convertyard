'use client'

import Link from 'next/link'
import { ToolShell } from '@/components/tool-shell/tool-shell'
import { config } from '@/content/tools/ico-to-png'

export default function Page() {
  return (
    <ToolShell
      config={config}
      afterHowItWorks={
        <section className="mt-4">
          <h2 className="text-2xl font-semibold text-fg">
            ICO vs PNG &mdash; Differences Explained
          </h2>

          <p className="mt-4 text-base text-fg-muted">
            A normal PNG file is a{' '}
            <strong className="text-fg">single raster-based image</strong> of
            any size made up of pixels arranged in a grid. In comparison, an ICO
            file is a{' '}
            <strong className="text-fg">
              container developed by Microsoft for Windows
            </strong>{' '}
            to store icons in different resolutions. For example, an ICO file
            can hold different sizes and resolutions of the same image:{' '}
            <strong className="text-fg">16&times;16 pixels</strong> for very
            small use in UI elements,{' '}
            <strong className="text-fg">32&times;32 pixels</strong> for normal
            use on the desktop,{' '}
            <strong className="text-fg">48&times;48 pixels</strong> for use on
            the taskbar, and finally{' '}
            <strong className="text-fg">128&times;128 or 256&times;256 pixels</strong>{' '}
            for high DPI displays. The operating system (e.g., a browser) then
            chooses the right version to display based on predetermined
            parameters.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            One of the biggest hindrances for ICO files outside the Windows
            ecosystem is their structure.{' '}
            <strong className="text-fg">
              Most web-based platforms, image editing software, and design tools
              cannot read ICO files.
            </strong>{' '}
            PNG is an alternative if you need a format that possesses similar
            characteristics to an ICO, such as{' '}
            <strong className="text-fg">full transparency</strong> and{' '}
            <strong className="text-fg">lossless compression</strong>, but is
            fully supported on the web.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            When you use this converter, it pulls the{' '}
            <strong className="text-fg">highest resolution image</strong> from
            the container, so you&rsquo;ll have a usable file that you can
            upload to the web or revise in any image editing software, web
            platform, or design tool.
          </p>

          <h3 className="mt-10 text-lg font-semibold text-fg">
            Why Convert ICO to PNG
          </h3>

          <p className="mt-4 text-base text-fg-muted">
            One reason is to change the design, tweak the color, resize it, or
            alter the background. Since most software like Adobe, Figma, or
            Affinity Designer{' '}
            <strong className="text-fg">doesn&rsquo;t support ICO files</strong>
            , converting to PNG first is the easiest method to open and edit
            without any compatibility issues.
          </p>

          <p className="mt-4 text-base text-fg-muted">
            Another reason is when you need to{' '}
            <strong className="text-fg">
              repurpose a Windows-based app icon for a website
            </strong>
            . While you can use the icon itself as a favicon for a website, you
            can&rsquo;t use it as an avatar on an Instagram or Facebook page.
            You&rsquo;ll need to convert it to a format like PNG for{' '}
            <strong className="text-fg">universal compatibility</strong> with
            these platforms.
          </p>

          <h3 className="mt-10 text-lg font-semibold text-fg">
            Why Keep ICO
          </h3>

          <p className="mt-4 text-base text-fg-muted">
            ICO files are needed in{' '}
            <strong className="text-fg">Windows environments</strong> where the
            system needs the file to display a software icon. This includes
            older versions of Windows Explorer as well as Windows desktop
            shortcuts (.exe files) or taskbar icons. You&rsquo;ll need the ICO
            file if you&rsquo;re developing Windows software to show your logo
            as a branding tool if you&rsquo;re planning on selling the software.
            Otherwise, ICO files are generally only of use for editing, web use,
            and design work, and{' '}
            <Link href="/png-to-ico" className="underline hover:text-fg">
              PNG files are generally more practical
            </Link>
            .
          </p>

          <h3 className="mt-10 text-lg font-semibold text-fg">Side-by-side</h3>

          <ul className="mt-4 space-y-2 text-base text-fg-muted">
            <li>
              <strong className="text-fg">Format type:</strong> The ICO format
              contains several images of different sizes within one file. PNG is
              a single-size image file.
            </li>
            <li>
              <strong className="text-fg">Best for:</strong> Windows app icons
              and favicons (ICO). Editing, web graphics, and universal
              compatibility (PNG).
            </li>
            <li>
              <strong className="text-fg">Transparency:</strong> Both formats
              support transparent backgrounds.
            </li>
            <li>
              <strong className="text-fg">Compatibility:</strong> PNG is
              compatible with nearly all software, websites, and social media
              platforms, whereas ICO is a{' '}
              <strong className="text-fg">Windows-specific file type</strong>.
              Most image editors and web platforms can&rsquo;t natively open ICO
              files.
            </li>
            <li>
              <strong className="text-fg">Editability:</strong> PNG images are
              compatible with most image editing software. ICO files must be
              opened using{' '}
              <strong className="text-fg">specialized software</strong> or
              converted to another format prior to editing.
            </li>
            <li>
              <strong className="text-fg">File size:</strong> For a given set of
              icon resolutions, the ICO will typically be{' '}
              <strong className="text-fg">larger than the PNG</strong> because
              it contains all of the resolutions in one file. The PNG file, by
              contrast, contains only a single-resolution image.
            </li>
          </ul>
        </section>
      }
    />
  )
}
