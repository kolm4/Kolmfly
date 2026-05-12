import { createContext, useContext, useState, useEffect } from 'react'

const STORAGE_KEY = 'fly_cart'

const CartContext = createContext(null)

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

function normalizeItem(item) {
  if (!item || typeof item !== 'object') return null
  return {
    id: String(item.id ?? ''),
    name: typeof item.name === 'string' && item.name ? item.name : 'Товар',
    price: Number(item.price),
    image: typeof item.image === 'string' ? item.image : '',
    quantity: Math.max(1, Number(item.quantity) || 1),
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          const list = parsed.map(normalizeItem).filter(Boolean)
          setItems(list)
        }
      }
    } catch (_) {}
  }, [])

  useEffect(() => {
    try {
      const toSave = items.map((i) => ({
        id: i.id,
        name: i.name,
        price: Number(i.price) || 0,
        image: i.image || '',
        quantity: i.quantity,
      }))
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave))
    } catch (_) {}
  }, [items])

  const addToCart = (product) => {
    if (!product) return
    const id = String(product.id ?? `cart-${Date.now()}`)
    const name = product.name || 'Товар'
    const price = Number(product.price)
    const image = product.image || ''
    const normalized = {
      id,
      name,
      price: Number.isFinite(price) ? price : 0,
      image,
      quantity: 1,
    }
    setItems((prev) => {
      const existing = prev.find((i) => i.id === id)
      if (existing) {
        return prev.map((i) =>
          i.id === id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      return [...prev, normalized]
    })
  }

  const updateQuantity = (productId, newQuantity) => {
    const id = String(productId)
    const qty = Math.max(1, Number(newQuantity) || 1)
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: qty } : i))
    )
  }

  const removeFromCart = (productId) => {
    const id = String(productId)
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  const clearCart = () => setItems([])

  const total = items.reduce((sum, item) => {
    const p = Number(item.price)
    const q = Number(item.quantity)
    return sum + (Number.isFinite(p) ? p : 0) * (Number.isFinite(q) && q > 0 ? q : 1)
  }, 0)

  const addItem = (product, _size, quantity = 1) => {
    for (let i = 0; i < (quantity || 1); i++) addToCart(product)
  }

  const value = {
    items,
    total,
    totalItems: items.length,
    addToCart,
    addItem,
    updateQuantity,
    removeFromCart,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
