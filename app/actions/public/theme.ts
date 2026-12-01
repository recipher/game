/** `localStorage` key holding the user's explicit choice: `'light'` or `'dark'`. */
export const THEME_STORAGE_KEY = 'theme'

/**
 * Inline `<head>` script that sets `<html class="dark">` before first paint, so there's no flash
 * of the wrong theme. Uses the stored choice if there is one, otherwise the system preference,
 * and keeps following the system preference while no choice is stored.
 */
export const themeScript = `(() => {
  const media = matchMedia('(prefers-color-scheme: dark)')
  const apply = () => {
    let stored = null
    try { stored = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)}) } catch {}
    document.documentElement.classList.toggle('dark', stored ? stored === 'dark' : media.matches)
  }
  apply()
  media.addEventListener('change', apply)
})()`
