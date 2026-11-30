<script setup lang="ts">
import { UI_ACTION_ICONS } from '~/lib/ui-icons'
import type { ColorThemePreference } from '~/lib/color-theme'

const { t } = useI18n()
const { preference, cyclePreference } = useColorTheme()

const iconByPreference: Record<ColorThemePreference, string> = {
  light: UI_ACTION_ICONS.sun,
  dark: UI_ACTION_ICONS.moon,
  system: UI_ACTION_ICONS.monitor,
}

const label = computed(() => {
  if (preference.value === 'dark') {
    return t('theme.dark')
  }
  if (preference.value === 'system') {
    return t('theme.system')
  }
  return t('theme.light')
})

const ariaLabel = computed(() => t('theme.switch', { mode: label.value }))
</script>

<template>
  <button
    type="button"
    class="ui-header-icon-btn"
    :aria-label="ariaLabel"
    :title="ariaLabel"
    @click="cyclePreference"
  >
    <Icon
      :icon="iconByPreference[preference]"
      class="ui-icon-lg"
      aria-hidden="true"
    />
  </button>
</template>
