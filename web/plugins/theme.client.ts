import {
  COLOR_THEME_STORAGE_KEY,
  isColorThemePreference,
} from '~/lib/color-theme'

/**
 * Color theme: class-based `.dark` (not OS media alone).
 * Default preference is light — the warm clay brand reads best there.
 * Users can pick light / dark / system via the header toggle.
 */
export default defineNuxtPlugin(() => {
  const { preference, setPreference, syncFromDom, systemIsDark, resolved } =
    useColorTheme()

  // Prefer localStorage if cookie is empty (same key as FOUC boot script).
  try {
    const stored = localStorage.getItem(COLOR_THEME_STORAGE_KEY)
    if (isColorThemePreference(stored) && stored !== preference.value) {
      setPreference(stored)
    } else {
      syncFromDom()
    }
  } catch {
    syncFromDom()
  }

  const mq = window.matchMedia('(prefers-color-scheme: dark)')
  function onSystemChange() {
    systemIsDark.value = mq.matches
    const root = document.documentElement
    const next = resolved.value
    root.classList.toggle('dark', next === 'dark')
    root.style.colorScheme = next
  }

  if (typeof mq.addEventListener === 'function') {
    mq.addEventListener('change', onSystemChange)
  } else {
    mq.addListener(onSystemChange)
  }
})
