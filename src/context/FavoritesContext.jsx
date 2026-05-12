import { createContext, useContext, useState, useCallback, useEffect } from 'react'

const STORAGE_KEY = 'fly_favorites'

const FavoritesContext = createContext(null)

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites used outside FavoritesProvider')
  return ctx
}

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (_) {}
  return []
}

function saveFavorites(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch (_) {}
}

export function FavoritesProvider({ children }) {
  const [items, setItems] = useState(loadFavorites)

  useEffect(() => {
    saveFavorites(items)
  }, [items])

  const addItem = useCallback((product) => {
    const snapshot = {
      id: product.id,
      name: product.name,
      price: product.price,
      oldPrice: product.oldPrice,
      image: product.image,
      article: product.article,
    }
    setItems((prev) => {
      if (prev.some((x) => x.id === product.id)) return prev
      return [...prev, snapshot]
    })
  }, [])

  const removeItem = useCallback((productId) => {
    setItems((prev) => prev.filter((x) => x.id !== productId))
  }, [])

  const toggle = useCallback((product) => {
    setItems((prev) => {
      const exists = prev.some((x) => x.id === product.id)
      if (exists) return prev.filter((x) => x.id !== product.id)
      const snapshot = {
        id: product.id,
        name: product.name,
        price: product.price,
        oldPrice: product.oldPrice,
        image: product.image,
        article: product.article,
      }
      return [...prev, snapshot]
    })
  }, [])

  const isFavorite = useCallback(
    (productId) => items.some((x) => x.id === productId),
    [items]
  )

  const totalItems = items.length

  const value = {
    items,
    totalItems,
    addItem,
    removeItem,
    toggle,
    isFavorite,
  }

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
