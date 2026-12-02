import type { Handle, RemixNode } from 'remix/component'

import { routes } from '../routes.ts'
import { Document } from './document.tsx'
import { withFontParam } from './fonts.prototype.tsx' // PROTOTYPE
import { ThemeToggle } from './public/theme-toggle.tsx'

/** Screens in the navigation, in order. `home` is the play screen. */
const SCREENS = [
  { key: 'home', label: 'play' },
  { key: 'map', label: 'map' },
  { key: 'inventory', label: 'inventory' },
  { key: 'journal', label: 'journal' },
  { key: 'settings', label: 'settings' },
] as const

export type Screen = (typeof SCREENS)[number]['key']

export interface LayoutProps {
  /** The screen being shown; highlighted in the navigation. */
  screen: Screen
  /** Main pane content. */
  children?: RemixNode
  /** Inspector pane content, always visible beside the main pane. Stacks below it on small screens. */
  aside?: RemixNode
  /** Pinned to the bottom of the main pane, e.g. a command prompt. */
  prompt?: RemixNode
  title?: string
}

/**
 * Page shell: a three-pane console. A header bar spans the top; below it the navigation sits on the
 * left, the main pane (with an optional prompt pinned to its bottom) in the centre and the
 * inspector on the right. On small screens the panes stack and the navigation runs across the top.
 */
export function Layout(handle: Handle<LayoutProps>) {
  return () => {
    let { screen, children, aside, prompt, title } = handle.props
    let active = SCREENS.find((s) => s.key === screen) ?? SCREENS[0]

    return (
      <Document title={title}>
        <div class="flex min-h-dvh flex-col font-mono md:grid md:h-dvh md:grid-cols-[10rem_1fr_14rem] md:grid-rows-[auto_1fr]">
          <header class="flex items-center justify-between border-b px-3 py-1 text-xs md:col-span-3">
            <a href={withFontParam(routes.home.href())}>
              game://<span class="text-muted-foreground">{active.label}</span>
            </a>
            <ThemeToggle />
          </header>

          <nav class="flex gap-1 overflow-x-auto border-b p-2 text-sm md:flex-col md:gap-0 md:border-r md:border-b-0">
            {SCREENS.map((s) => (
              <a
                key={s.key}
                href={withFontParam(routes[s.key].href())}
                aria-current={s.key === active.key ? 'page' : undefined}
                class={
                  'px-2 py-0.5 whitespace-pre ' +
                  (s.key === active.key ? 'bg-foreground text-background' : 'hover:bg-muted')
                }
              >
                {s.key === active.key ? '> ' : '  '}
                {s.label}
              </a>
            ))}
          </nav>

          <div class="flex min-h-0 flex-1 flex-col">
            <main class="flex-1 overflow-auto p-4">{children}</main>
            {prompt && <div class="border-t px-3 py-2 text-sm">{prompt}</div>}
          </div>

          <aside class="border-t p-3 text-xs md:overflow-auto md:border-t-0 md:border-l">
            {aside}
          </aside>
        </div>
      </Document>
    )
  }
}
