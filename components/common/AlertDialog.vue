<template>
  <Dialog :open="alertDialog.isOpen" @update:open="alertDialog.close">
    <DialogContent class="w-11/12 sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle class="pt-2 pb-2">{{ alertDialog.title }}</DialogTitle>
        <DialogDescription>
          {{ alertDialog.description }}
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <Button class="bg-pastel-primary" type="button" @click="handleConfirm">
          확인
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

<script setup lang="ts">
import { useAlertDialogStore } from '~/stores/useAlertDialog'
import { storeToRefs } from 'pinia'

// Shadcn-vue components like Dialog and Button are auto-imported by Nuxt.

const alertDialog = useAlertDialogStore()

// Destructuring with storeToRefs to maintain reactivity.
const { onConfirm } = storeToRefs(alertDialog)

const handleConfirm = () => {
  if (onConfirm.value) {
    onConfirm.value()
  }
  alertDialog.close()
}
</script>
