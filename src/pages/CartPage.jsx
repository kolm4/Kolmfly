import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function CartPage() {
  const cart = useCart()
  const items = cart.items ?? []
  const total = Number(cart.total) || 0
  const updateQuantity = typeof cart.updateQuantity === 'function' ? cart.updateQuantity : () => {}
  const removeFromCart = typeof cart.removeFromCart === 'function' ? cart.removeFromCart : () => {}

  if (items.length === 0) {
    return (
      <div className="cart-page cart-page--empty">
        <div className="cart-page__inner">
          <div className="cart-page__empty">
            <div className="cart-page__empty-icon" aria-hidden>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M6 6V4a2 2 0 012-2h4"/></svg>
            </div>
            <h1 className="cart-page__title">Корзина пуста</h1>
            <p className="cart-page__empty-text">Добавьте товары из каталога — они появятся здесь.</p>
            <Link to="/catalog" className="cart-page__btn-primary">Перейти в каталог</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="cart-page__inner">
        <h1 className="cart-page__title">Корзина</h1>
        <div className="cart-page__list">
          {items.map((item) => (
            <div key={item.id} className="cart-page__row">
              <Link to="/catalog" className="cart-page__row-img-wrap">
                <img src={item.image} alt="" className="cart-page__row-img" />
              </Link>
              <div className="cart-page__row-info">
                <Link to="/catalog" className="cart-page__row-name">{item.name || 'Товар'}</Link>
                <div className="cart-page__row-price">{(Number(item.price) || 0).toLocaleString('ru-RU')} ₽</div>
              </div>
              <div className="cart-page__row-controls">
                <div className="cart-page__qty">
                  <button type="button" className="cart-page__qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Меньше">−</button>
                  <span className="cart-page__qty-val">{item.quantity}</span>
                  <button type="button" className="cart-page__qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Больше">+</button>
                </div>
                <button type="button" className="cart-page__remove" onClick={() => removeFromCart(item.id)} aria-label="Удалить">Удалить</button>
              </div>
              <div className="cart-page__row-total">{((Number(item.price) || 0) * (Number(item.quantity) || 1)).toLocaleString('ru-RU')} ₽</div>
            </div>
          ))}
        </div>
        <div className="cart-page__footer">
          <div className="cart-page__total-block">
            <span className="cart-page__total-label">Итого</span>
            <span className="cart-page__total-sum">{(Number(total) || 0).toLocaleString('ru-RU')} ₽</span>
          </div>
          <Link to="/catalog" className="cart-page__btn-secondary">Продолжить покупки</Link>
          <Link to="/checkout" className="cart-page__btn-primary">Оформить заказ</Link>
        </div>
      </div>
    </div>
  )
}

export default CartPage
