import { clientEntry, on, type Handle } from 'remix/component'

import { Button } from '../../ui/button.tsx'
import { THEME_STORAGE_KEY } from './theme.ts'

/**
 * Switches between light and dark mode and remembers the choice. The current theme lives on
 * `<html class="dark">` (set before paint by `themeScript` in `theme.ts`), so the button keeps no
 * state: CSS picks which icon to show.
 */
export const ThemeToggle = clientEntry(import.meta.url, function ThemeToggle(_handle: Handle) {
  return () => (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      mix={on('click', () => {
        let isDark = document.documentElement.classList.toggle('dark')
        try {
          localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light')
        } catch {
          // Storage can be unavailable (private mode, blocked cookies); the toggle still works.
        }
      })}
    >
      <MoonIcon />
      <SunIcon />
    </Button>
  )
})

function MoonIcon() {
  return () => (
    <svg
      class="dark:hidden"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  )
}

function SunIcon() {
  return () => (
    <svg
      class="hidden dark:block"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  )
}
