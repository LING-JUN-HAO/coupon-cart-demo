import { computed, ref } from 'vue'

export function useCart() {
  const items = ref([])

  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0),
  )

  function addItem(product, quantity = 1) {
    const found = items.value.find((item) => item.id === product.id)
    if (found) {
      found.quantity += quantity
    } else {
      items.value.push({ ...product, quantity })
    }
  }

  function updateQuantity(id, quantity) {
    const found = items.value.find((item) => item.id === id)
    if (found && quantity >= 1) {
      found.quantity = quantity
    }
  }

  function removeItem(id) {
    items.value = items.value.filter((item) => item.id !== id)
  }

  return { items, subtotal, addItem, updateQuantity, removeItem }
}
