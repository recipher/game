import type { Handle, RemixNode } from 'remix/component'
import { css, unsafeHTML } from 'remix/component'
import { ImportMap } from 'remix/component/server'

import { assets, scriptEntry } from '../assets.ts'
import { FontPrototypeHead, FontPrototypeSwitcher } from './fonts.prototype.tsx' // PROTOTYPE
import { themeScript } from './public/theme.ts'

// Compiled from app/ui/globals.css by the Tailwind CLI (`npm run css:build`).
const globalStylesHref = await assets.getHref('app/styles/globals.css')

export interface DocumentProps {
  children?: RemixNode
  head?: RemixNode
  title?: string
}

const DEFAULT_TITLE = readAppDisplayName('Game')

export function Document(handle: Handle<DocumentProps>) {
  return () => {
    let { children, head, title = DEFAULT_TITLE } = handle.props
    let { href, importMap, preloads } = scriptEntry

    return (
      <html lang="en">
        <head>
          <link rel="stylesheet" href={globalStylesHref} />
          <script innerHTML={unsafeHTML(themeScript)} />
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="color-scheme" content="light dark" />
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
          <link
            rel="preload"
            href="/fonts/geist-mono/GeistMono-Variable.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
          <title>{title}</title>
          {head}
          <FontPrototypeHead />
          <ImportMap value={importMap} />
          {preloads.map((preloadHref) => (
            <link key={preloadHref} rel="modulepreload" href={preloadHref} />
          ))}
          <script type="module" src={href}></script>
        </head>
        <body mix={css({ margin: 0 })}>
          {children}
          <FontPrototypeSwitcher />
        </body>
      </html>
    )
  }
}

function readAppDisplayName(value: string): string {
  return value.startsWith('%%') ? 'Remix App' : decodeURIComponent(value)
}
