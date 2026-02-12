<script setup lang="ts">
import { Search } from 'lucide-vue-next'

const { t } = useI18n()
const query = ref('')
</script>

<template>
  <div class="relative">
    <Search class="absolute left-2.5 top-2.5 size-4 text-muted-foreground" aria-hidden="true" />
    <Input
      v-model="query"
      type="search"
      :placeholder="t('common.search')"
      :aria-label="t('common.search')"
      class="pl-9"
      autocomplete="off"
      spellcheck="false"
    />
  </div>
</template>
