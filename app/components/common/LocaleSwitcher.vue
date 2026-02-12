<script setup lang="ts">
import { Languages } from 'lucide-vue-next'

const { locales, t } = useI18n()
const { setLocale } = useI18n()

const availableLocales = computed(() =>
  locales.value.map(l => typeof l === 'string' ? { code: l, name: l } : l),
)
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="ghost" size="icon" :aria-label="t('common.language')">
        <Languages class="size-4" aria-hidden="true" />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuItem
        v-for="loc in availableLocales"
        :key="loc.code"
        @click="setLocale(loc.code)"
      >
        {{ loc.name }}
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
