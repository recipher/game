// PROTOTYPE: throwaway. Do not ship.
//
// Question: which typeface should the game use?
// Six fonts (three mono, three not) applied to every page, switchable via `?font=A..F`
// (floating bar or ← / →). Nav links carry `?font=` so the choice survives moving between
// screens. Without `?font=` the pages render as normal. Google Fonts are loaded for the
// prototype only; Geist Mono is the self-hosted one already on main.

import { getContext } from 'remix/middleware/async-context'

import { PrototypeSwitcher } from './public/prototype-switcher.tsx'

const FONTS = [
  { key: 'A', name: 'Geist Mono', kind: 'mono', google: null },
  { key: 'B', name: 'JetBrains Mono', kind: 'mono', google: 'JetBrains+Mono:ital,wght@0,100..800;1,100..800' },
  { key: 'C', name: 'IBM Plex Mono', kind: 'mono', google: 'IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;0,700;1,400' },
  { key: 'D', name: 'Geist', kind: 'sans', google: 'Geist:wght@100..900' },
  { key: 'E', name: 'Literata', kind: 'serif', google: 'Literata:ital,opsz,wght@0,7..72,200..900;1,7..72,200..900' },
  // shadcn/ui's original default. Newer shadcn templates use Geist (option D).
  { key: 'F', name: 'Inter', kind: 'sans', google: 'Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900' },
] as const

const FALLBACK = { mono: 'ui-monospace, monospace', sans: 'ui-sans-serif, system-ui, sans-serif', serif: 'ui-serif, Georgia, serif' }

function activeFont() {
  let key = getContext().url.searchParams.get('font')
  return key ? (FONTS.find((f) => f.key === key) ?? FONTS[0]) : null
}

/** Appends `?font=` to an href while the prototype is active, so nav keeps the choice. */
export function withFontParam(href: string) {
  let font = activeFont()
  return font ? `${href}?font=${font.key}` : href
}

/** Goes in `<head>`: loads the chosen font and forces it onto every element. */
export function FontPrototypeHead() {
  return () => {
    let font = activeFont()
    if (!font) return null
    return (
      <>
        {font.google && (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link rel="stylesheet" href={`https://fonts.googleapis.com/css2?family=${font.google}&display=swap`} />
          </>
        )}
        <style>{`html body, html body * { font-family: '${font.name}', ${FALLBACK[font.kind]} !important; }`}</style>
      </>
    )
  }
}

/** Goes at the end of `<body>`: the floating switcher, labelled with the font name and kind. */
export function FontPrototypeSwitcher() {
  return () => {
    let font = activeFont()
    if (!font || process.env.NODE_ENV === 'production') return null
    return (
      <PrototypeSwitcher
        param="font"
        variants={FONTS.map((f) => ({ key: f.key, name: `${f.name} · ${f.kind}` }))}
        current={font.key}
      />
    )
  }
}
