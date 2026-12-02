// PROTOTYPE: throwaway. Do not ship.
//
// Question: what should the game's screen layout and navigation look like?
// Five structurally different layouts on the home route, switchable via `?variant=A..E`
// (floating bar or ← / →). Each has the same five screens, navigated via `?screen=`.
// Content is dummy. Without `?variant=` the home route renders the real HomePage.

import type { Handle } from 'remix/component'

import { routes } from '../routes.ts'
import { Button } from '../ui/button.tsx'
import { Document } from './document.tsx'
import { PrototypeSwitcher } from './public/prototype-switcher.tsx'
import { ThemeToggle } from './public/theme-toggle.tsx'

// ---------------------------------------------------------------------------------------------
// Dummy data

const SCREENS = [
  { key: 'play', label: 'Play', glyph: '▶' },
  { key: 'map', label: 'Map', glyph: '◇' },
  { key: 'inventory', label: 'Inventory', glyph: '▣' },
  { key: 'journal', label: 'Journal', glyph: '✎' },
  { key: 'settings', label: 'Settings', glyph: '⚙' },
] as const

type ScreenKey = (typeof SCREENS)[number]['key']

const STATS = { health: 7, maxHealth: 10, gold: 23, day: 3 }
const INVENTORY = ['A brass lantern', 'A folded map', 'Three matches', 'A rusted key']
const JOURNAL = [
  { day: 1, text: 'Washed ashore below the cliffs. The lighthouse is dark.' },
  { day: 2, text: 'Found a fisherman’s hut. Someone left in a hurry.' },
  { day: 3, text: 'The stair door is locked from the inside.' },
]
const PLACES = ['Shore', 'Hut', 'Cliff path', 'Lighthouse', 'Lantern room']

const VARIANTS = [
  { key: 'A', name: 'Sidebar rail', Component: VariantA },
  { key: 'B', name: 'Book with tabs', Component: VariantB },
  { key: 'C', name: 'HUD + bottom dock', Component: VariantC },
  { key: 'D', name: 'Three-pane console', Component: VariantD },
  { key: 'E', name: 'Hub menu', Component: VariantE },
]

// ---------------------------------------------------------------------------------------------
// Entry point

export function HomeLayoutsPrototype(handle: Handle<{ variant: string; screen: string | null }>) {
  return () => {
    let { variant, screen } = handle.props
    let entry = VARIANTS.find((v) => v.key === variant) ?? VARIANTS[0]
    let Component = entry.Component
    return (
      <Document title={`Prototype ${entry.key}: ${entry.name}`}>
        <Component variant={entry.key} screen={screen} />
        {process.env.NODE_ENV !== 'production' && (
          <PrototypeSwitcher
            variants={VARIANTS.map(({ key, name }) => ({ key, name }))}
            current={entry.key}
          />
        )}
      </Document>
    )
  }
}

interface VariantProps {
  variant: string
  /** `null` means no screen chosen yet (only the hub variant cares). */
  screen: string | null
}

function current(screen: string | null): ScreenKey {
  return SCREENS.find((s) => s.key === screen)?.key ?? 'play'
}

function href(variant: string, screen?: ScreenKey) {
  let params = new URLSearchParams({ variant })
  if (screen) params.set('screen', screen)
  return `${routes.home.href()}?${params}`
}

function label(screen: ScreenKey) {
  return SCREENS.find((s) => s.key === screen)!.label
}

// ---------------------------------------------------------------------------------------------
// Shared screen content (the layouts differ; the dummy content doesn't need to)

function ScreenBody(handle: Handle<{ screen: ScreenKey }>) {
  return () => {
    let { screen } = handle.props
    switch (screen) {
      case 'play':
        return (
          <div class="space-y-4">
            <h1 class="text-2xl font-semibold tracking-tight">The Old Lighthouse</h1>
            <p class="text-muted-foreground">
              You stand at the foot of a crumbling lighthouse. Waves break on the rocks below, and
              a narrow stair winds up into the dark.
            </p>
            <div class="flex flex-wrap gap-2">
              <Button>Climb the stair</Button>
              <Button variant="outline">Search the rocks</Button>
              <Button variant="ghost">Go back</Button>
            </div>
          </div>
        )
      case 'map':
        return (
          <div class="space-y-4">
            <h1 class="text-2xl font-semibold tracking-tight">Map</h1>
            <ol class="flex flex-wrap items-center gap-2 text-sm">
              {PLACES.map((place, i) => (
                <li key={place} class="flex items-center gap-2">
                  <span
                    class={
                      place === 'Lighthouse'
                        ? 'rounded-md bg-primary px-2 py-1 text-primary-foreground'
                        : 'rounded-md border px-2 py-1'
                    }
                  >
                    {place}
                  </span>
                  {i < PLACES.length - 1 && <span class="text-muted-foreground">→</span>}
                </li>
              ))}
            </ol>
          </div>
        )
      case 'inventory':
        return (
          <div class="space-y-4">
            <h1 class="text-2xl font-semibold tracking-tight">Inventory</h1>
            <ul class="divide-y rounded-lg border">
              {INVENTORY.map((item) => (
                <li key={item} class="px-3 py-2 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )
      case 'journal':
        return (
          <div class="space-y-4">
            <h1 class="text-2xl font-semibold tracking-tight">Journal</h1>
            {JOURNAL.map((entry) => (
              <p key={entry.day} class="text-sm">
                <span class="font-medium">Day {entry.day}.</span>{' '}
                <span class="text-muted-foreground">{entry.text}</span>
              </p>
            ))}
          </div>
        )
      case 'settings':
        return (
          <div class="space-y-4">
            <h1 class="text-2xl font-semibold tracking-tight">Settings</h1>
            <div class="flex items-center justify-between rounded-lg border px-3 py-2 text-sm">
              Theme <ThemeToggle />
            </div>
            <div class="flex items-center justify-between rounded-lg border px-3 py-2 text-sm">
              Text speed <span class="text-muted-foreground">Normal</span>
            </div>
          </div>
        )
    }
  }
}

function StatLine() {
  return () => (
    <span class="text-sm tabular-nums">
      ♥ {STATS.health}/{STATS.maxHealth} · ◎ {STATS.gold} · Day {STATS.day}
    </span>
  )
}

// ---------------------------------------------------------------------------------------------
// A: Persistent left sidebar rail, full-height app shell.

function VariantA(handle: Handle<VariantProps>) {
  return () => {
    let { variant, screen } = handle.props
    let active = current(screen)
    return (
      <div class="flex min-h-dvh">
        <nav class="flex w-56 shrink-0 flex-col border-r bg-muted/40 p-3">
          <a href={href(variant)} class="mb-6 px-2 font-semibold tracking-tight">
            Game
          </a>
          <ul class="space-y-1">
            {SCREENS.map((s) => (
              <li key={s.key}>
                <a
                  href={href(variant, s.key)}
                  class={
                    'flex items-center gap-3 rounded-md px-2 py-1.5 text-sm ' +
                    (s.key === active
                      ? 'bg-accent font-medium text-accent-foreground'
                      : 'text-muted-foreground hover:bg-accent/60')
                  }
                >
                  <span class="w-4 text-center">{s.glyph}</span>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <div class="mt-auto px-2 text-muted-foreground">
            <StatLine />
          </div>
        </nav>
        <main class="flex-1 p-8">
          <div class="max-w-2xl">
            <ScreenBody screen={active} />
          </div>
        </main>
      </div>
    )
  }
}

// ---------------------------------------------------------------------------------------------
// B: Narrow centred reading column, like a book. Tabs under the title, no chrome elsewhere.

function VariantB(handle: Handle<VariantProps>) {
  return () => {
    let { variant, screen } = handle.props
    let active = current(screen)
    return (
      <div class="mx-auto max-w-xl px-6 py-12">
        <header class="mb-8 text-center">
          <p class="font-serif text-3xl italic">The Old Lighthouse</p>
          <p class="mt-1 text-xs tracking-widest text-muted-foreground uppercase">
            Chapter I · Day {STATS.day}
          </p>
        </header>
        <nav class="mb-10 flex justify-center gap-6 border-b text-sm">
          {SCREENS.map((s) => (
            <a
              key={s.key}
              href={href(variant, s.key)}
              class={
                '-mb-px border-b-2 pb-2 ' +
                (s.key === active
                  ? 'border-foreground font-medium'
                  : 'border-transparent text-muted-foreground hover:text-foreground')
              }
            >
              {s.label}
            </a>
          ))}
        </nav>
        <article class="font-serif text-lg leading-relaxed">
          <ScreenBody screen={active} />
        </article>
      </div>
    )
  }
}

// ---------------------------------------------------------------------------------------------
// C: Game HUD. Stats bar on top, scene fills the screen, mobile-style icon dock at the bottom.

function VariantC(handle: Handle<VariantProps>) {
  return () => {
    let { variant, screen } = handle.props
    let active = current(screen)
    return (
      <div class="flex h-dvh flex-col bg-gradient-to-b from-slate-900 to-slate-700 text-slate-50">
        <header class="flex items-center justify-between px-4 py-2 text-sm">
          <span class="rounded-full bg-black/40 px-3 py-1">
            <StatLine />
          </span>
          <span class="rounded-full bg-black/40 px-3 py-1">{label(active)}</span>
        </header>
        <main class="flex flex-1 items-end justify-center overflow-auto p-4 pb-6">
          <div class="dark w-full max-w-lg rounded-xl bg-background/90 p-5 text-foreground shadow-2xl backdrop-blur">
            <ScreenBody screen={active} />
          </div>
        </main>
        <nav class="grid grid-cols-5 border-t border-white/10 bg-black/60 pb-14">
          {SCREENS.map((s) => (
            <a
              key={s.key}
              href={href(variant, s.key)}
              class={
                'flex flex-col items-center gap-0.5 py-2 text-xs ' +
                (s.key === active ? 'text-yellow-300' : 'text-slate-400 hover:text-slate-100')
              }
            >
              <span class="text-lg">{s.glyph}</span>
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    )
  }
}

// ---------------------------------------------------------------------------------------------
// D: Dense three-pane console. Nav left, main centre, always-visible inspector right,
// command prompt pinned at the bottom of the centre pane.

function VariantD(handle: Handle<VariantProps>) {
  return () => {
    let { variant, screen } = handle.props
    let active = current(screen)
    return (
      <div class="grid h-dvh grid-cols-[10rem_1fr_14rem] grid-rows-[auto_1fr] font-mono text-sm">
        <header class="col-span-3 flex items-center justify-between border-b px-3 py-1.5 text-xs">
          <span>game://lighthouse/{active}</span>
          <StatLine />
        </header>
        <nav class="border-r p-2">
          {SCREENS.map((s) => (
            <a
              key={s.key}
              href={href(variant, s.key)}
              class={
                'block px-2 py-0.5 ' +
                (s.key === active ? 'bg-foreground text-background' : 'hover:bg-muted')
              }
            >
              {s.key === active ? '> ' : '  '}
              {s.key}
            </a>
          ))}
        </nav>
        <section class="flex min-h-0 flex-col">
          <div class="flex-1 overflow-auto p-4 font-sans">
            <ScreenBody screen={active} />
          </div>
          <div class="border-t px-3 py-2 pb-14">
            <span class="text-muted-foreground">&gt;</span>{' '}
            <input
              class="w-[90%] bg-transparent outline-none"
              placeholder="type a command, e.g. climb stair"
            />
          </div>
        </section>
        <aside class="space-y-4 border-l p-3 text-xs">
          <div>
            <p class="mb-1 text-muted-foreground">inventory</p>
            <ul>
              {INVENTORY.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p class="mb-1 text-muted-foreground">latest</p>
            <p>{JOURNAL[JOURNAL.length - 1].text}</p>
          </div>
        </aside>
      </div>
    )
  }
}

// ---------------------------------------------------------------------------------------------
// E: Hub menu. No persistent nav: a title-screen menu, each screen full-page with a back link.

function VariantE(handle: Handle<VariantProps>) {
  return () => {
    let { variant, screen } = handle.props
    if (!screen) {
      return (
        <div class="flex min-h-dvh flex-col items-center justify-center gap-10 p-6">
          <div class="text-center">
            <p class="text-4xl font-bold tracking-tight">The Old Lighthouse</p>
            <p class="mt-2 text-muted-foreground">
              <StatLine />
            </p>
          </div>
          <nav class="flex w-64 flex-col gap-2">
            {SCREENS.map((s, i) => (
              <a
                key={s.key}
                href={href(variant, s.key)}
                class={
                  'rounded-lg border px-4 py-3 text-center text-lg hover:bg-accent ' +
                  (i === 0 ? 'bg-primary text-primary-foreground hover:bg-primary/90' : '')
                }
              >
                {i === 0 ? 'Continue' : s.label}
              </a>
            ))}
          </nav>
        </div>
      )
    }
    let active = current(screen)
    return (
      <div class="mx-auto max-w-2xl p-6">
        <nav class="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
          <a href={href(variant)} class="hover:text-foreground">
            ← Menu
          </a>
          <span>/</span>
          <span class="text-foreground">{label(active)}</span>
        </nav>
        <ScreenBody screen={active} />
      </div>
    )
  }
}
