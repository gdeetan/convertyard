'use client'

import { ToolShell } from '@/components/tool-shell/tool-shell'
import { config } from '@/content/tools/jpg-to-svg'

export default function Page() {
  return (
    <ToolShell
      config={config}
      notice={
        <p className="rounded-lg border border-border bg-bg-elevated px-4 py-3 text-sm text-fg-muted">
          <strong className="text-fg">Best for logos and line art.</strong> Photos will
          produce poor results — thousands of tiny paths that don&rsquo;t scale well.
          For clean results, use a high-contrast image with a white or transparent background.
        </p>
      }
    />
  )
}
