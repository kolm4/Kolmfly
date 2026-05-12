import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'kolm_orders'

function loadOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveOrders(orders) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders))
  } catch {}
}

const OrdersContext = createContext(null)

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState(loadOrders)

  useEffect(() => {
    saveOrders(orders)
  }, [orders])

  const addOrder = useCallback((payload) => {
    const id = `order-${Date.now()}`
    const number = String(10000 + orders.length + 1)
    const order = {
      id,
      number,
      date: new Date().toISOString(),
      status: 'Принят',
      ...payload,
    }
    setOrders((prev) => [order, ...prev])
    return order
  }, [orders.length])

  const getOrderById = useCallback((id) => orders.find((o) => o.id === id), [orders])
  const getOrderByNumber = useCallback((num) => orders.find((o) => o.number === String(num)), [orders])

  const value = { orders, addOrder, getOrderById, getOrderByNumber }
  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
}

export function useOrders() {
  const ctx = useContext(OrdersContext)
  if (!ctx) throw new Error('useOrders must be used within OrdersProvider')
  return ctx
}
