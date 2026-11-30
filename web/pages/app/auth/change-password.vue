<script setup lang="ts">
import { ref } from 'vue'

import AuthPasswordInput from '~/components/auth/AuthPasswordInput.vue'
import { ApiError, changePassword } from '~/lib/auth-api'
import { useAuthStore } from '~/stores/auth'

definePageMeta({
  /** Minimal chrome — auth middleware blocks other /app routes until password is changed. */
  layout: 'auth-gate',
  middleware: 'auth',
})

const { t } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()

const currentPassword = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const formError = ref('')
const successMessage = ref('')
const isSubmitting = ref(false)

async function handleSubmit() {
  formError.value = ''
  successMessage.value = ''

  const next = newPassword.value.trim()
  const confirm = confirmPassword.value.trim()

  if (next.length < 8) {
    formError.value = t('auth.passwordTooShort')
    return
  }

  if (next !== confirm) {
    formError.value = t('auth.passwordMismatch')
    return
  }

  if (!auth.accessToken) {
    formError.value = t('auth.notSignedIn')
    return
  }

  isSubmitting.value = true
  try {
    const current =
      auth.mustChangePassword ? undefined : currentPassword.value.trim()

    const result = await changePassword(auth.accessToken, next, current)
    auth.clearMustChangePassword()
    successMessage.value = result.message
    currentPassword.value = ''
    newPassword.value = ''
    confirmPassword.value = ''
    setTimeout(() => {
      void navigateTo(localePath('/app/profile'))
    }, 800)
  } catch (error) {
    if (error instanceof ApiError) {
      formError.value = error.message
    } else {
      formError.value = t('common.serverError')
    }
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section class="ui-auth-shell">
    <NuxtLink
      v-if="!auth.mustChangePassword"
      :to="localePath('/app/profile')"
      class="ui-link-back"
    >
      {{ $t('auth.backToProfile') }}
    </NuxtLink>

    <div class="ui-auth-card" :class="{ 'mt-3': !auth.mustChangePassword }">
      <h1 class="ui-auth-title">{{ $t('auth.changePasswordTitle') }}</h1>
      <p v-if="auth.mustChangePassword" class="ui-alert-warning mt-3">
        {{ $t('auth.mustChangeHint') }}
      </p>
      <p v-else class="ui-auth-subtitle">
        {{ $t('auth.changePasswordHint') }}
      </p>

      <p v-if="formError" class="ui-alert-error mt-4" role="alert">
        {{ formError }}
      </p>
      <p v-if="successMessage" class="ui-alert-success mt-4" role="status">
        {{ successMessage }}
      </p>

      <form class="mt-6 space-y-4" @submit.prevent="handleSubmit">
        <div v-if="!auth.mustChangePassword">
          <label class="ui-label-spaced" for="current-password">
            {{ $t('auth.currentPassword') }}
          </label>
          <AuthPasswordInput
            id="current-password"
            v-model="currentPassword"
            autocomplete="current-password"
            required
          />
        </div>
        <div>
          <label class="ui-label-spaced" for="new-password">
            {{ $t('auth.newPassword') }}
          </label>
          <AuthPasswordInput
            id="new-password"
            v-model="newPassword"
            autocomplete="new-password"
            :minlength="8"
            required
          />
          <span class="ui-hint mt-1 block">{{ $t('auth.passwordMinHint') }}</span>
        </div>
        <div>
          <label class="ui-label-spaced" for="confirm-password">
            {{ $t('auth.confirmPassword') }}
          </label>
          <AuthPasswordInput
            id="confirm-password"
            v-model="confirmPassword"
            autocomplete="new-password"
            :minlength="8"
            required
          />
        </div>
        <button
          type="submit"
          :disabled="isSubmitting"
          class="ui-btn-primary ui-btn-lg ui-btn-block"
        >
          {{ isSubmitting ? $t('common.saving') : $t('auth.updatePassword') }}
        </button>
      </form>
    </div>
  </section>
</template>
