<script setup lang="ts">
import AuthPasswordInput from '~/components/auth/AuthPasswordInput.vue'
import AppBrandMark from '~/components/layout/AppBrandMark.vue'
import { ApiError, loginUser } from '~/lib/auth-api'
import { resolveSameOriginRedirect } from '~/lib/same-origin-redirect'
import { useAuthStore } from '~/stores/auth'

definePageMeta({
  layout: 'default',
})

const { t } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const config = useRuntimeConfig()

usePageSeo({
  title: computed(() => t('meta.login.title')),
  description: computed(() => t('meta.login.description')),
  noindex: true,
})

const email = ref('')
const password = ref('')
const formError = ref('')
const isSubmitting = ref(false)
const isReady = ref(false)

const redirectTarget = computed(() =>
  resolveSameOriginRedirect(
    typeof route.query.redirect === 'string' ? route.query.redirect : null,
  ),
)

const resetPath = computed(() => {
  const query: Record<string, string> = { mode: 'reset' }
  const trimmed = email.value.trim()
  if (trimmed) {
    query.email = trimmed
  }
  return { path: localePath('/app/auth'), query }
})

onMounted(() => {
  if (route.query.signout === '1') {
    auth.signOut()
    void router.replace({ path: localePath('/login') })
  }
  auth.hydrateFromStorage()
  if (auth.user?.isAdmin) {
    auth.signOut()
  }
  if (route.query.adminOnly === '1') {
    const adminUrl = String(config.public.adminUrl || 'http://localhost:3001')
    formError.value = t('auth.adminUseAdminApp', { url: adminUrl })
  }
  isReady.value = true
})

function signOutOnPage() {
  auth.signOut()
  void router.replace({ path: localePath('/login') })
}

async function handleSubmit() {
  formError.value = ''
  isSubmitting.value = true
  try {
    const session = await loginUser(email.value.trim(), password.value)
    auth.setSession(session)

    if (session.mustChangePassword) {
      await navigateTo(localePath('/app/auth/change-password'))
      return
    }

    await navigateTo(redirectTarget.value)
  } catch (error) {
    if (error instanceof ApiError) {
      formError.value = error.message
    } else {
      formError.value = t('auth.serverError')
    }
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section class="ui-auth-shell">
    <div class="ui-auth-card">
      <div class="ui-auth-hero">
        <div class="ui-auth-hero-mark">
          <AppBrandMark />
        </div>
        <div>
          <h1 class="ui-auth-title">{{ $t('auth.loginTitle') }}</h1>
          <p class="ui-auth-subtitle">
            {{ $t('auth.loginSubtitle') }}
          </p>
        </div>
      </div>

      <div
        v-if="isReady && auth.isAuthenticated"
        class="ui-card-muted"
      >
        <p class="ui-body">
          {{ $t('auth.signedInAs', { name: auth.displayName }) }}
        </p>
        <div class="mt-3 flex flex-wrap gap-2">
          <NuxtLink
            :to="localePath('/feed')"
            class="ui-btn-primary ui-btn-sm"
          >
            {{ $t('auth.goToGallery') }}
          </NuxtLink>
          <button
            type="button"
            class="ui-btn-secondary ui-btn-sm"
            @click="signOutOnPage"
          >
            {{ $t('auth.signOut') }}
          </button>
        </div>
      </div>

      <form
        v-else-if="isReady"
        class="space-y-4"
        @submit.prevent="handleSubmit"
      >
        <div>
          <label for="email" class="ui-label-spaced">{{ $t('auth.email') }}</label>
          <input
            id="email"
            v-model="email"
            type="email"
            autocomplete="email"
            required
            class="ui-input"
          />
        </div>

        <div>
          <div class="ui-auth-label-row">
            <label for="password" class="ui-label">{{ $t('auth.password') }}</label>
            <NuxtLink
              :to="resetPath"
              class="ui-auth-forgot"
            >
              {{ $t('auth.forgotPassword') }}
            </NuxtLink>
          </div>
          <AuthPasswordInput
            id="password"
            v-model="password"
            autocomplete="current-password"
            required
          />
        </div>

        <p
          v-if="formError"
          class="ui-alert-error"
          role="alert"
        >
          {{ formError }}
        </p>

        <button
          type="submit"
          class="ui-btn-primary ui-btn-lg ui-btn-block"
          :disabled="isSubmitting"
        >
          {{ isSubmitting ? $t('auth.signingIn') : $t('auth.logIn') }}
        </button>
      </form>

      <p class="ui-auth-footer">
        <NuxtLink :to="localePath('/feed')" class="ui-link">
          {{ $t('auth.backToGallery') }}
        </NuxtLink>
        <span class="ui-auth-divider" aria-hidden="true">·</span>
        <NuxtLink
          :to="localePath('/app/auth?mode=register')"
          class="ui-link"
        >
          {{ $t('auth.createAccount') }}
        </NuxtLink>
      </p>
    </div>
  </section>
</template>
