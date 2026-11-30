<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'

import UserAvatar from '~/components/UserAvatar.vue'
import { fetchMarketplaceInquiryUnreadCount } from '~/lib/marketplace-inquiries-api'
import { fetchUnreadNotificationCount } from '~/lib/notifications-api'
import { UI_ACTION_ICONS } from '~/lib/ui-icons'
import { useAuthStore } from '~/stores/auth'

const { t } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()

const MENU_WIDTH = 192
const MENU_GAP = 8
const VIEWPORT_PADDING = 8

const isOpen = ref(false)
const rootRef = ref<HTMLElement | null>(null)
const menuRef = ref<HTMLElement | null>(null)
const menuPosition = ref({ top: '0px', left: '0px' })
const unreadInquiryCount = ref(0)
const unreadNotificationCount = ref(0)
let unreadPollTimer: ReturnType<typeof setInterval> | null = null

const hasUnreadInquiries = computed(() => unreadInquiryCount.value > 0)
const hasUnreadNotifications = computed(() => unreadNotificationCount.value > 0)
/** Dot on avatar: any unread item hidden inside the account menu. */
const hasAccountAttention = computed(
  () => hasUnreadInquiries.value || hasUnreadNotifications.value,
)

const avatarMenuAriaLabel = computed(() => {
  const name = auth.displayName
  if (!hasAccountAttention.value) {
    return `Account menu: ${name}`
  }
  const parts: string[] = []
  if (unreadNotificationCount.value > 0) {
    parts.push(`${unreadNotificationCount.value} unread notifications`)
  }
  if (unreadInquiryCount.value > 0) {
    parts.push(`${unreadInquiryCount.value} unread listing messages`)
  }
  return `Account menu: ${name}. ${parts.join(', ')}`
})

function updateMenuPosition() {
  if (!rootRef.value) {
    return
  }
  const anchor = rootRef.value.getBoundingClientRect()
  const menuWidth = menuRef.value?.offsetWidth ?? MENU_WIDTH
  let left = anchor.right - menuWidth
  left = Math.max(
    VIEWPORT_PADDING,
    Math.min(left, window.innerWidth - menuWidth - VIEWPORT_PADDING),
  )
  menuPosition.value = {
    top: `${anchor.bottom + MENU_GAP}px`,
    left: `${left}px`,
  }
}

function bindPositionListeners() {
  window.addEventListener('resize', updateMenuPosition)
  window.addEventListener('scroll', updateMenuPosition, true)
}

function unbindPositionListeners() {
  window.removeEventListener('resize', updateMenuPosition)
  window.removeEventListener('scroll', updateMenuPosition, true)
}

function onDocumentPointerDown(event: PointerEvent) {
  const target = event.target as Node | null
  if (!target) {
    return
  }
  if (rootRef.value?.contains(target) || menuRef.value?.contains(target)) {
    return
  }
  isOpen.value = false
}

watch(isOpen, async (open) => {
  if (open) {
    await nextTick()
    updateMenuPosition()
    bindPositionListeners()
    window.addEventListener('pointerdown', onDocumentPointerDown, true)
  } else {
    unbindPositionListeners()
    window.removeEventListener('pointerdown', onDocumentPointerDown, true)
  }
})

onUnmounted(() => {
  unbindPositionListeners()
  window.removeEventListener('pointerdown', onDocumentPointerDown, true)
  stopUnreadPolling()
})

function toggleMenu() {
  isOpen.value = !isOpen.value
}

function closeMenu() {
  isOpen.value = false
}

function signOut() {
  auth.signOut()
  unreadInquiryCount.value = 0
  unreadNotificationCount.value = 0
  closeMenu()
  void navigateTo(localePath('/feed'))
}

async function loadUnreadCounts() {
  const token = auth.accessToken
  if (!token) {
    unreadInquiryCount.value = 0
    unreadNotificationCount.value = 0
    return
  }
  try {
    const [{ unreadCount }, notifications] = await Promise.all([
      fetchMarketplaceInquiryUnreadCount(token),
      fetchUnreadNotificationCount(token),
    ])
    unreadInquiryCount.value = unreadCount
    unreadNotificationCount.value = notifications.unreadCount
  } catch {
    // Ignore polling failures in header menu.
  }
}

function startUnreadPolling() {
  stopUnreadPolling()
  unreadPollTimer = setInterval(() => {
    void loadUnreadCounts()
  }, 20000)
}

function stopUnreadPolling() {
  if (!unreadPollTimer) {
    return
  }
  clearInterval(unreadPollTimer)
  unreadPollTimer = null
}

watch(
  () => auth.accessToken,
  (token) => {
    if (!token) {
      stopUnreadPolling()
      unreadInquiryCount.value = 0
      unreadNotificationCount.value = 0
      return
    }
    void loadUnreadCounts()
    startUnreadPolling()
  },
  { immediate: true },
)

watch(isOpen, (open) => {
  if (open) {
    void loadUnreadCounts()
  }
})
</script>

<template>
  <div ref="rootRef" class="ui-header-auth">
    <button
      type="button"
      class="ui-avatar-trigger ui-avatar-trigger--header relative"
      :aria-label="avatarMenuAriaLabel"
      :aria-expanded="isOpen"
      aria-haspopup="menu"
      @click="toggleMenu"
    >
      <UserAvatar
        :avatar-url="auth.user?.avatarUrl"
        :label="auth.avatarLabel"
        size="header"
      />
      <span
        v-if="hasAccountAttention"
        class="absolute -right-0.5 -top-0.5 inline-flex h-3 w-3 rounded-full bg-amber-500 ring-2 ring-white dark:ring-stone-900"
        aria-hidden="true"
      />
    </button>
  </div>

  <Teleport to="body">
    <div
      v-show="isOpen"
      ref="menuRef"
      class="ui-menu ui-header-user-menu fixed z-[200] w-48"
      :style="menuPosition"
      role="menu"
    >
      <template v-if="auth.mustChangePassword">
        <p class="px-3 py-2 text-xs leading-snug text-(--ui-text-muted)" role="note">
          {{ t('auth.mustChangeMenuHint') }}
        </p>
        <NuxtLink
          :to="localePath('/app/auth/change-password')"
          class="ui-menu-item"
          role="menuitem"
          @click="closeMenu"
        >
          <Icon :icon="UI_ACTION_ICONS.reset" class="ui-icon-sm" aria-hidden="true" />
          {{ t('auth.changePasswordTitle') }}
        </NuxtLink>
      </template>
      <template v-else>
        <NuxtLink
          :to="localePath('/app/profile')"
          class="ui-menu-item"
          role="menuitem"
          @click="closeMenu"
        >
          <Icon :icon="UI_ACTION_ICONS.user" class="ui-icon-sm" aria-hidden="true" />
          {{ t('auth.profile') }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/app/friends')"
          class="ui-menu-item"
          role="menuitem"
          @click="closeMenu"
        >
          <Icon :icon="UI_ACTION_ICONS.users" class="ui-icon-sm" aria-hidden="true" />
          {{ t('auth.friends') }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/app/my-pets')"
          class="ui-menu-item"
          role="menuitem"
          @click="closeMenu"
        >
          <Icon :icon="UI_ACTION_ICONS.pets" class="ui-icon-sm" aria-hidden="true" />
          {{ t('auth.myPets') }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/app/my-posts')"
          class="ui-menu-item"
          role="menuitem"
          @click="closeMenu"
        >
          <Icon :icon="UI_ACTION_ICONS.posts" class="ui-icon-sm" aria-hidden="true" />
          {{ t('auth.myPosts') }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/app/my-listings')"
          class="ui-menu-item"
          role="menuitem"
          @click="closeMenu"
        >
          <Icon :icon="UI_ACTION_ICONS.store" class="ui-icon-sm" aria-hidden="true" />
          {{ t('auth.myListings') }}
          <span
            v-if="hasUnreadInquiries"
            class="ml-auto inline-flex min-w-5 items-center justify-center rounded-full bg-primary-600 px-1.5 py-0.5 text-xs font-semibold text-white"
          >
            {{ unreadInquiryCount }}
          </span>
        </NuxtLink>
        <NuxtLink
          :to="localePath('/app/notifications')"
          class="ui-menu-item"
          role="menuitem"
          @click="closeMenu"
        >
          <Icon :icon="UI_ACTION_ICONS.notifications" class="ui-icon-sm" aria-hidden="true" />
          {{ t('auth.notifications') }}
          <span
            v-if="unreadNotificationCount > 0"
            class="ml-auto inline-flex min-w-5 items-center justify-center rounded-full bg-primary-600 px-1.5 py-0.5 text-xs font-semibold text-white"
          >
            {{ unreadNotificationCount }}
          </span>
        </NuxtLink>
        <NuxtLink
          v-if="auth.user?.isBetaTester && !auth.user?.isAdmin"
          :to="localePath('/app/feedback')"
          class="ui-menu-item"
          role="menuitem"
          @click="closeMenu"
        >
          <Icon :icon="UI_ACTION_ICONS.feedback" class="ui-icon-sm" aria-hidden="true" />
          {{ t('auth.feedback') }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/app/saved')"
          class="ui-menu-item"
          role="menuitem"
          @click="closeMenu"
        >
          <Icon :icon="UI_ACTION_ICONS.bookmark" class="ui-icon-sm" aria-hidden="true" />
          {{ t('auth.saved') }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/app/liked-pets')"
          class="ui-menu-item"
          role="menuitem"
          @click="closeMenu"
        >
          <Icon :icon="UI_ACTION_ICONS.heart" class="ui-icon-sm" aria-hidden="true" />
          {{ t('auth.likedPets') }}
        </NuxtLink>
      </template>
      <button
        type="button"
        class="ui-menu-item ui-menu-item-danger w-full border-t border-(--ui-border)"
        role="menuitem"
        @click="signOut"
      >
        <Icon :icon="UI_ACTION_ICONS.logout" class="ui-icon-sm" aria-hidden="true" />
        {{ t('auth.logOut') }}
      </button>
    </div>
  </Teleport>
</template>
