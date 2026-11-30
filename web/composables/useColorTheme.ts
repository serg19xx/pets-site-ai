import {
  COLOR_THEME_COOKIE,
  COLOR_THEME_STORAGE_KEY,
  DEFAULT_COLOR_THEME,
  isColorThemePreference,
  nextColorTheme,
  resolveColorTheme,
  type ColorThemePreference,
} from '~/lib/color-theme'

function readSystemIsDark(): boolean {
  if (!import.meta.client) {
    return false
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function applyResolvedTheme(resolved: 'light' | 'dark') {
  if (!import.meta.client) {
    return
  }
  const root = document.documentElement
  root.classList.toggle('dark', resolved === 'dark')
  root.style.colorScheme = resolved
}

export function useColorTheme() {
  const cookie = useCookie<ColorThemePreference | null>(COLOR_THEME_COOKIE, {
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  })

  const preference = useState<ColorThemePreference>('color-theme-preference', () => {
    if (isColorThemePreference(cookie.value)) {
      return cookie.value
    }
    return DEFAULT_COLOR_THEME
  })

  const systemIsDark = useState('color-theme-system-dark', () => readSystemIsDark())

  const resolved = computed(() =>
    resolveColorTheme(preference.value, systemIsDark.value),
  )

  function persist(next: ColorThemePreference) {
    preference.value = next
    cookie.value = next
    if (import.meta.client) {
      try {
        localStorage.setItem(COLOR_THEME_STORAGE_KEY, next)
      } catch {
        // Ignore private-mode / blocked storage.
      }
    }
    applyResolvedTheme(resolveColorTheme(next, systemIsDark.value))
  }

  function setPreference(next: ColorThemePreference) {
    persist(next)
  }

  function cyclePreference() {
    persist(nextColorTheme(preference.value))
  }

  function syncFromDom() {
    systemIsDark.value = readSystemIsDark()
    applyResolvedTheme(resolved.value)
  }

  return {
    preference,
    resolved,
    systemIsDark,
    setPreference,
    cyclePreference,
    syncFromDom,
  }
}
