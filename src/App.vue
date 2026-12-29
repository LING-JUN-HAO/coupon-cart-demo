<script setup>
import { useCart } from './composables/useCart'

const products = [
  { id: 1, name: '原子筆', price: 45 },
  { id: 2, name: '筆記本', price: 120 },
  { id: 3, name: '後背包', price: 890 },
]

const {
  items,
  subtotal,
  total,
  appliedCoupon,
  couponError,
  addItem,
  updateQuantity,
  removeItem,
  applyCoupon,
} = useCart()
</script>

<template>
  <main>
    <h1>購物車</h1>

    <ul>
      <li v-for="product in products" :key="product.id">
        {{ product.name }}　{{ product.price }} 元
        <button @click="addItem(product)">加入</button>
      </li>
    </ul>

    <h2>已選商品</h2>
    <ul>
      <li v-for="item in items" :key="item.id">
        {{ item.name }}
        <input
          type="number"
          min="1"
          :value="item.quantity"
          @change="updateQuantity(item.id, Number($event.target.value))"
        />
        <button @click="removeItem(item.id)">移除</button>
      </li>
    </ul>

    <p>小計：{{ subtotal }} 元</p>

    <button :disabled="!!appliedCoupon" @click="applyCoupon()">套用折 100 元優惠券</button>
    <p v-if="couponError" role="alert">{{ couponError }}</p>
    <p v-if="appliedCoupon">已折抵 {{ appliedCoupon.discount }} 元</p>

    <p>總金額：{{ total }} 元</p>
  </main>
</template>
