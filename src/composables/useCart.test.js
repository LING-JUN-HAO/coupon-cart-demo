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
