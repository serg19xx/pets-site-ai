<script setup lang="ts">
import { BRAND_LOGO_SRC } from '~/lib/brand-logo'

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <NuxtLink
    :to="localePath('/feed')"
    class="ui-brand-mark-btn"
    :aria-label="t('common.brand')"
  >
    <img
      :src="BRAND_LOGO_SRC"
      :alt="t('common.brand')"
      class="ui-brand-mark ui-brand-mark--circle"
      width="48"
      height="48"
      decoding="async"
      fetchpriority="high"
    />
  </NuxtLink>
</template>
