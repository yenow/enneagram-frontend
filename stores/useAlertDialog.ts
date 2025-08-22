import { defineStore } from 'pinia'
import { ref } from 'vue'

type ConfirmCallback = (() => void) | null

export const useAlertDialogStore = defineStore('alertDialog', () => {
  const isOpen = ref(false)
  const title = ref('')
  const description = ref('')
  const onConfirm = ref<ConfirmCallback>(null)

  function show(
    newTitle: string,
    newDescription: string,
    newOnConfirm: ConfirmCallback = null
  ) {
    title.value = newTitle
    description.value = newDescription
    onConfirm.value = newOnConfirm
    isOpen.value = true
  }

  function close() {
    isOpen.value = false
  }

  return { isOpen, title, description, onConfirm, show, close }
})
