<script setup lang="ts">
import { Copy, Download, Upload } from 'lucide-vue-next'

const props = defineProps<{
  exportText: string
}>()

const emit = defineEmits<{
  import: [text: string]
}>()

const isExport = ref(true)
const importText = ref('')
const copied = ref(false)

function copyToClipboard() {
  navigator.clipboard.writeText(props.exportText)
  copied.value = true
  setTimeout(() => copied.value = false, 2000)
}

function handleImport() {
  if (importText.value.trim()) {
    emit('import', importText.value.trim())
    importText.value = ''
  }
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex gap-2">
      <Button
        :variant="isExport ? 'default' : 'outline'"
        size="sm"
        @click="isExport = true"
      >
        <Download class="mr-1 size-4" />
        Export
      </Button>
      <Button
        :variant="!isExport ? 'default' : 'outline'"
        size="sm"
        @click="isExport = false"
      >
        <Upload class="mr-1 size-4" />
        Import
      </Button>
    </div>

    <!-- Export -->
    <div v-if="isExport">
      <div class="relative">
        <pre class="max-h-64 overflow-auto rounded-md bg-muted p-4 text-sm">{{ exportText || 'No Pokémon to export' }}</pre>
        <Button
          v-if="exportText"
          variant="ghost"
          size="icon"
          class="absolute right-2 top-2 size-7"
          @click="copyToClipboard"
        >
          <Copy class="size-3.5" />
        </Button>
      </div>
      <p v-if="copied" class="mt-1 text-xs text-green-600">
        Copied!
      </p>
    </div>

    <!-- Import -->
    <div v-else class="space-y-2">
      <textarea
        v-model="importText"
        class="w-full rounded-md border bg-background p-3 text-sm font-mono"
        rows="8"
        placeholder="Paste Showdown format here..."
      />
      <Button
        size="sm"
        :disabled="!importText.trim()"
        @click="handleImport"
      >
        Import Team
      </Button>
    </div>
  </div>
</template>
