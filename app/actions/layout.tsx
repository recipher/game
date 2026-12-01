import type { Handle, RemixNode } from 'remix/component'

import { routes } from '../routes.ts'
import { Document } from './document.tsx'
import { ThemeToggle } from './public/theme-toggle.tsx'

export interface LayoutProps {
  /** Main column content. */
  children?: RemixNode
  /** Side column content. Stacks below the main column on small screens. */
  aside?: RemixNode
  title?: string
}

/**
 * Page shell: header, a two-column body, and a footer that sits at the bottom of the viewport
 * even when the content is short.
 */
export function Layout(handle: Handle<LayoutProps>) {
  return () => {
    let { children, aside, title } = handle.props

    return (
      <Document title={title}>
        <div class="flex min-h-dvh flex-col">
          <header class="border-b">
            <div class="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
              <a href={routes.home.href()} class="font-semibold tracking-tight">
                Game
              </a>
              <ThemeToggle />
            </div>
          </header>

          <div class="mx-auto grid w-full max-w-5xl flex-1 gap-6 px-4 py-6 md:grid-cols-[1fr_16rem]">
            <main>{children}</main>
            <aside>{aside}</aside>
          </div>

          <footer class="border-t">
            <div class="mx-auto max-w-5xl px-4 py-4 text-sm text-muted-foreground">
              Built with Remix
            </div>
          </footer>
        </div>
      </Document>
    )
  }
}
