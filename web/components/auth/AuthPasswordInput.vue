<script setup lang="ts">
import { UI_ACTION_ICONS } from '~/lib/ui-icons'

const model = defineModel<string>({ required: true })

const props = withDefaults(
  defineProps<{
    id: string
    autocomplete?: string
    required?: boolean
    disabled?: boolean
    minlength?: number
  }>(),
  {
    autocomplete: 'current-password',
    required: false,
    disabled: false,
  },
)

const { t } = useI18n()
const isVisible = ref(false)

const inputType = computed(() => (isVisible.value ? 'text' : 'password'))
const toggleLabel = computed(() =>
  isVisible.value ? t('auth.hidePassword') : t('auth.showPassword'),
)
</script>

<template>
  <div class="ui-password-wrap">
    <input
      :id="props.id"
      v-model="model"
      :type="inputType"
      :autocomplete="props.autocomplete"
      :required="props.required"
      :disabled="props.disabled"
      :minlength="props.minlength"
      class="ui-input"
    />
    <button
      type="button"
      class="ui-password-toggle"
      :aria-label="toggleLabel"
      :title="toggleLabel"
      :aria-pressed="isVisible"
      @click="isVisible = !isVisible"
    >
      <Icon
        :icon="isVisible ? UI_ACTION_ICONS.eyeOff : UI_ACTION_ICONS.eye"
        class="ui-icon-sm"
        aria-hidden="true"
      />
    </button>
  </div>
</template>
