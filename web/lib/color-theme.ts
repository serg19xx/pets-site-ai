export type ColorThemePreference = 'light' | 'dark' | 'system'

export const COLOR_THEME_COOKIE = 'pets_color_theme'
export const COLOR_THEME_STORAGE_KEY = 'pets_color_theme'
export const DEFAULT_COLOR_THEME: ColorThemePreference = 'light'

export const COLOR_THEME_ORDER: ColorThemePreference[] = ['light', 'dark', 'system']

export function isColorThemePreference(value: unknown): value is ColorThemePreference {
  return value === 'light' || value === 'dark' || value === 'system'
}

export function nextColorTheme(current: ColorThemePreference): ColorThemePreference {
  const index = COLOR_THEME_ORDER.indexOf(current)
  return COLOR_THEME_ORDER[(index + 1) % COLOR_THEME_ORDER.length]!
}

export function resolveColorTheme(
  preference: ColorThemePreference,
  systemIsDark: boolean,
): 'light' | 'dark' {
  if (preference === 'system') {
    return systemIsDark ? 'dark' : 'light'
  }
  return preference
}
