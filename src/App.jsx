import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { FavoritesProvider } from './context/FavoritesContext'
import { OrdersProvider } from './context/OrdersContext'
import Header from './components/Header'
import Footer from './components/Footer'
import AuthModal from './components/AuthModal'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import AccountPage from './pages/AccountPage'
import StaticPage from './pages/StaticPage'
import CartPage from './pages/CartPage'
import FavoritesPage from './pages/FavoritesPage'
import CheckoutPage from './pages/CheckoutPage'
import OrderSuccessPage from './pages/OrderSuccessPage'

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = src
    s.onload = resolve
    s.onerror = reject
    document.body.appendChild(s)
  })
}

function App() {
  const location = useLocation()
  const isCatalog = location.pathname === '/catalog' || location.pathname.startsWith('/catalog/')
  const wrapperClass = 'wrapper1 ' + (isCatalog ? 'with_left_block catalog_page' : 'front_page')
  useEffect(() => {
    document.body.className = isCatalog ? 'app catalog-page' : 'app front-page'
  }, [isCatalog])
  useEffect(() => {
    if (window.CheckTopMenuDotted) return
    loadScript('/js/jquery-2.1.3.min.js')
      .then(() => loadScript('/js/speed.min.js'))
      .then(() => {
        if (typeof window.CheckTopMenuDotted === 'function') {
          window.CheckTopMenuDotted()
        }
        if (typeof window.CheckTopMenuPadding === 'function') {
          window.CheckTopMenuPadding()
        }
        if (typeof window.CheckTopMenuOncePadding === 'function') {
          window.CheckTopMenuOncePadding()
        }
      })
      .catch(() => {})
  }, [])

  return (
    <AuthProvider>
      <CartProvider>
        <FavoritesProvider>
        <OrdersProvider>
        <div className={wrapperClass}>
          <Header />
          <div className="wraps hover_shine" id="content">
            <Routes>
              <Route path="/" element={<div className="middle"><HomePage /></div>} />
              <Route path="/catalog" element={<CatalogPage />} />
              <Route path="/catalog/:slug" element={<CatalogPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/page/:slug" element={<StaticPage />} />
          </Routes>
          </div>
          <Footer />
        </div>
        <AuthModal />
      </OrdersProvider>
      </FavoritesProvider>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
