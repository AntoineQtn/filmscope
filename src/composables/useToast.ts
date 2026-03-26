import { ref } from 'vue'

const toastVisible = ref<boolean>(false)
const toastMessage = ref<string>('')

/**
 * A custom hook that provides functionality for displaying a toast message.
 * The toast message can be displayed and hidden using a reactive reference.
 * The toast message is automatically hidden after 2 seconds.
 * The hook also provides a function to show a toast with a specified message.
 * The toast message is set to the provided message and the toast is displayed.
 *
 * @return {Object} An object containing:
 * - `toastVisible` {Ref<boolean>} A reactive reference indicating whether the toast is visible.
 * - `toastMessage` {Ref<string>} A reactive reference holding the toast message.
 * - `showToast` {Function} A function that displays the toast with a specified message.
 */
export function useToast() {
  function showToast(message: string): void {
    toastMessage.value = message
    toastVisible.value = true
    setTimeout(() => toastVisible.value = false, 2000)
  }

  return { toastVisible, toastMessage, showToast }
}
