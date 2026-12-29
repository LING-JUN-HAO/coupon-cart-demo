import { computed, ref } from 'vue'

export const defaultCoupon = {
  code: 'SAVE100',
  discount: 100,
  minSpend: 500,
  expiresAt: '2099-12-31',
}

export function useCart() {
  const items = ref([])
  const appliedCoupon = ref(null)
  const couponError = ref('')

  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0),
  )

  const total = computed(() =>
    appliedCoupon.value ? subtotal.value - appliedCoupon.value.discount : subtotal.value,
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
      checkCoupon()
    }
  }

  function removeItem(id) {
    items.value = items.value.filter((item) => item.id !== id)
    checkCoupon()
  }

  function applyCoupon(coupon = defaultCoupon, now = new Date()) {
    couponError.value = ''

    if (appliedCoupon.value?.code === coupon.code) {
      return
    }
    if (new Date(coupon.expiresAt) < now) {
      couponError.value = '優惠券已過期'
      return
    }
    if (subtotal.value >= coupon.minSpend) {
      appliedCoupon.value = coupon
      return
    }
    couponError.value = `滿 ${coupon.minSpend} 元才能使用`
  }

  function checkCoupon() {
    if (appliedCoupon.value && subtotal.value < appliedCoupon.value.minSpend) {
      couponError.value = `未滿 ${appliedCoupon.value.minSpend} 元，已取消優惠券`
      appliedCoupon.value = null
    }
  }

  return {
    items,
    subtotal,
    total,
    appliedCoupon,
    couponError,
    addItem,
    updateQuantity,
    removeItem,
    applyCoupon,
  }
}
