import { describe, expect, test } from 'vitest'
import { useCart } from './useCart'

const pen = { id: 1, name: '原子筆', price: 45 }
const notebook = { id: 2, name: '筆記本', price: 120 }

describe('購物車', () => {
  test('加入商品後，小計正確', () => {
    const cart = useCart()
    cart.addItem(pen)
    cart.addItem(notebook)

    expect(cart.subtotal.value).toBe(165)
  })

  test('修改數量後，小計重新計算', () => {
    const cart = useCart()
    cart.addItem(pen)
    cart.updateQuantity(pen.id, 3)

    expect(cart.subtotal.value).toBe(135)
  })

  test('移除商品後，購物車正確更新', () => {
    const cart = useCart()
    cart.addItem(pen)
    cart.addItem(notebook)
    cart.removeItem(pen.id)

    expect(cart.items.value).toHaveLength(1)
    expect(cart.subtotal.value).toBe(120)
  })
})

// 對應 Issue #1 的驗收條件
describe('優惠券', () => {
  const backpack = { id: 3, name: '後背包', price: 890 }
  const bigNotebook = { id: 4, name: '精裝筆記本', price: 500 }

  test('小計未滿 500 元，不能使用優惠券', () => {
    // Given
    const cart = useCart()
    cart.addItem(pen)

    // When
    cart.applyCoupon()

    // Then
    expect(cart.total.value).toBe(45)
    expect(cart.couponError.value).toBe('滿 500 元才能使用')
  })

  test('小計剛好 500 元，可以使用優惠券', () => {
    const cart = useCart()
    cart.addItem(bigNotebook)

    cart.applyCoupon()

    expect(cart.total.value).toBe(400)
    expect(cart.couponError.value).toBe('')
  })

  test('移除商品後低於門檻，自動取消優惠券', () => {
    const cart = useCart()
    cart.addItem(backpack)
    cart.addItem(notebook)
    cart.applyCoupon()

    cart.removeItem(backpack.id)

    expect(cart.appliedCoupon.value).toBeNull()
    expect(cart.total.value).toBe(120)
    expect(cart.couponError.value).toBe('未滿 500 元，已取消優惠券')
  })

  test('同一張優惠券不能套用兩次', () => {
    const cart = useCart()
    cart.addItem(backpack)
    cart.applyCoupon()

    cart.applyCoupon()

    expect(cart.total.value).toBe(790)
  })

  test('過期的優惠券不能使用', () => {
    const cart = useCart()
    cart.addItem(backpack)
    const expired = { code: 'OLD100', discount: 100, minSpend: 500, expiresAt: '2025-12-31' }

    cart.applyCoupon(expired, new Date('2026-12-29'))

    expect(cart.total.value).toBe(890)
    expect(cart.couponError.value).toBe('優惠券已過期')
  })
})
