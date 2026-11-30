<script setup lang="ts">
import AppBrandMark from '~/components/layout/AppBrandMark.vue'
import LanguageSwitcher from '~/components/layout/LanguageSwitcher.vue'
import ThemeSwitcher from '~/components/layout/ThemeSwitcher.vue'
import { UI_ACTION_ICONS } from '~/lib/ui-icons'
import { useAuthStore } from '~/stores/auth'

const { t } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()

function signOut() {
  auth.signOut()
  void navigateTo(localePath('/login'))
}
</script>

<template>
  <div class="ui-shell">
    <header class="ui-header">
      <div class="ui-header-inner">
        <div class="ui-brand-link">
          <AppBrandMark />
          <NuxtLink :to="localePath('/feed')" class="ui-brand-home">
            <span class="ui-brand-wordmark hidden md:inline">
              <span class="ui-brand-wordmark-pet">{{ $t('common.brandPet') }}</span>
              <span class="ui-brand-wordmark-friends">{{ $t('common.brandFriends') }}</span>
            </span>
            <span class="sr-only">{{ $t('common.brand') }}</span>
          </NuxtLink>
        </div>

        <div class="flex-1" />

        <ThemeSwitcher />
        <LanguageSwitcher />
        <button
          type="button"
          class="ui-header-icon-btn"
          :aria-label="t('auth.logOut')"
          :title="t('auth.logOut')"
          @click="signOut"
        >
          <Icon :icon="UI_ACTION_ICONS.logout" class="ui-icon-lg" aria-hidden="true" />
        </button>
      </div>
    </header>

    <main class="ui-shell-main mx-auto w-full max-w-7xl py-6">
      <slot />
    </main>
  </div>
</template>
