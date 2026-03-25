import { ref } from 'vue'

const toastVisible = ref<boolean>(false)
const toastMessage = ref<string>('')

export function useToast() {
  function showToast(message: string): void {
    toastMessage.value = message
    toastVisible.value = true
    setTimeout(() => toastVisible.value = false, 2000)
  }

  return { toastVisible, toastMessage, showToast }
}
