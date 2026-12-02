// PROTOTYPE: throwaway variant switcher for UI prototypes. Do not ship.
import { clientEntry, navigate, on, type Handle } from 'remix/component'

export interface PrototypeSwitcherProps {
  variants: { key: string; name: string }[]
  current: string
  /** Search param to cycle. Defaults to `variant`. */
  param?: string
}

/** Floating bottom bar that cycles `?variant=` (or `param`) with buttons or the ← / → keys. */
export const PrototypeSwitcher = clientEntry(
  import.meta.url,
  function PrototypeSwitcher(handle: Handle<PrototypeSwitcherProps>) {
    let go = (step: number) => {
      let { variants, current } = handle.props
      let index = variants.findIndex((v) => v.key === current)
      let next = variants[(index + step + variants.length) % variants.length]
      let url = new URL(window.location.href)
      url.searchParams.set(handle.props.param ?? 'variant', next.key)
      void navigate(url.pathname + url.search, { history: 'replace', resetScroll: false })
    }

    handle.queueTask(() => {
      document.addEventListener(
        'keydown',
        (event) => {
          let target = event.target as HTMLElement | null
          if (target?.closest('input, textarea, select, [contenteditable]')) return
          if (event.key === 'ArrowLeft') go(-1)
          if (event.key === 'ArrowRight') go(1)
        },
        { signal: handle.signal },
      )
    })

    return () => {
      let { variants, current } = handle.props
      let active = variants.find((v) => v.key === current)
      return (
        <div class="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full bg-black px-2 py-1 font-mono text-xs text-white shadow-lg ring-2 ring-yellow-400">
          <button
            type="button"
            class="rounded-full px-2 py-1 hover:bg-white/20"
            aria-label="Previous variant"
            mix={on('click', () => go(-1))}
          >
            ←
          </button>
          <span class="px-2">
            {current} ({active?.name ?? '?'})
          </span>
          <button
            type="button"
            class="rounded-full px-2 py-1 hover:bg-white/20"
            aria-label="Next variant"
            mix={on('click', () => go(1))}
          >
            →
          </button>
        </div>
      )
    }
  },
)
