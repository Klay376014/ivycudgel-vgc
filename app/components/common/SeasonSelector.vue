<script setup lang="ts">
const { t } = useI18n()

const seasons = [
  { value: 'reg-h', label: 'Regulation H' },
  { value: 'reg-g', label: 'Regulation G' },
  { value: 'reg-f', label: 'Regulation F' },
]

const currentSeason = useState('season', () => 'reg-h')
</script>

<template>
  <Select v-model="currentSeason">
    <SelectTrigger class="w-[160px]" :aria-label="t('common.season')">
      <SelectValue :placeholder="t('common.season')" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem v-for="season in seasons" :key="season.value" :value="season.value">
        {{ season.label }}
      </SelectItem>
    </SelectContent>
  </Select>
</template>
