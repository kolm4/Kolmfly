import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useOrders } from '../context/OrdersContext'

function CheckoutPage() {
  const navigate = useNavigate()
  const { items, total, clearCart } = useCart()
  const { addOrder } = useOrders()
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    address: '',
    comment: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  if (items.length === 0 && !showSuccess) {
    return (
      <div className="checkout-wrap">
        <div className="checkout-empty">
          <p className="checkout-empty__text">Корзина пуста</p>
          <Link to="/catalog" className="checkout-empty__btn">Перейти в каталог</Link>
        </div>
      </div>
    )
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) return
    setSubmitting(true)
    addOrder({
      items: items.map((i) => ({ id: i.id, name: i.name, price: i.price, qty: i.quantity, image: i.image })),
      total,
      customer: { name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim(), city: form.city.trim(), address: form.address.trim(), comment: form.comment.trim() },
    })
    clearCart()
    setSubmitting(false)
    setShowSuccess(true)
  }

  function closeSuccess() {
    setShowSuccess(false)
    navigate('/')
  }

  return (
    <div className="checkout-wrap">
      {showSuccess && (
        <div className="order-success-popup-overlay" onClick={closeSuccess}>
          <div className="order-success-popup" onClick={(e) => e.stopPropagation()}>
            <div className="order-success-popup__icon" aria-hidden>
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
            </div>
            <h2 className="order-success-popup__title">Спасибо за заказ!</h2>
            <p className="order-success-popup__text">Мы свяжемся с вами в ближайшее время для подтверждения.</p>
            <button type="button" className="order-success-popup__btn" onClick={closeSuccess}>На главную</button>
          </div>
        </div>
      )}
      <div className="checkout-header">
        <div className="breadcrumbs">
          <Link to="/" className="checkout-breadcrumb">Главная</Link>
          <span className="checkout-breadcrumb-sep">/</span>
          <Link to="/cart" className="checkout-breadcrumb">Корзина</Link>
          <span className="checkout-breadcrumb-sep">/</span>
          <span className="checkout-breadcrumb-current">Оформление заказа</span>
        </div>
        <h1 className="checkout-title">Оформление заказа</h1>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="checkout-form__section">
            <h2 className="checkout-form__section-title">Контактные данные</h2>
            <div className="checkout-form__row">
              <label className="checkout-label">
                <span className="checkout-label__text">ФИО <span className="checkout-required">*</span></span>
                <input className="checkout-input" name="name" value={form.name} onChange={handleChange} placeholder="Иванова Ивана Ивановна" required />
              </label>
            </div>
            <div className="checkout-form__row checkout-form__row--two">
              <label className="checkout-label">
                <span className="checkout-label__text">Телефон <span className="checkout-required">*</span></span>
                <input className="checkout-input" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+7 (999) 000-00-00" required />
              </label>
              <label className="checkout-label">
                <span className="checkout-label__text">E-mail</span>
                <input className="checkout-input" name="email" type="email" value={form.email} onChange={handleChange} placeholder="mail@example.com" />
              </label>
            </div>
          </div>

          <div className="checkout-form__section">
            <h2 className="checkout-form__section-title">Доставка</h2>
            <div className="checkout-form__row">
              <label className="checkout-label">
                <span className="checkout-label__text">Город</span>
                <input className="checkout-input" name="city" value={form.city} onChange={handleChange} placeholder="Москва" />
              </label>
            </div>
            <div className="checkout-form__row">
              <label className="checkout-label">
                <span className="checkout-label__text">Адрес</span>
                <input className="checkout-input" name="address" value={form.address} onChange={handleChange} placeholder="Улица, дом, квартира" />
              </label>
            </div>
          </div>

          <div className="checkout-form__section">
            <h2 className="checkout-form__section-title">Комментарий к заказу</h2>
            <textarea className="checkout-textarea" name="comment" value={form.comment} onChange={handleChange} placeholder="Пожелания по доставке, время звонка и т.д." rows={3} />
          </div>

          <div className="checkout-form__actions">
            <Link to="/cart" className="checkout-btn checkout-btn--outline">Назад в корзину</Link>
            <button type="submit" className="checkout-btn checkout-btn--primary" disabled={submitting}>
              {submitting ? 'Отправка…' : 'Оформить заказ'}
            </button>
          </div>
        </form>

        <aside className="checkout-summary">
          <div className="checkout-summary__card">
            <h3 className="checkout-summary__title">Ваш заказ</h3>
            <ul className="checkout-summary__items">
              {items.map((item) => (
                <li key={item.id} className="checkout-summary__item">
                  <span className="checkout-summary__item-name">{item.name}</span>
                  <span className="checkout-summary__item-qty">×{item.quantity}</span>
                  <span className="checkout-summary__item-price">{(item.price * item.quantity).toLocaleString('ru-RU')} ₽</span>
                </li>
              ))}
            </ul>
            <div className="checkout-summary__total">
              <span>Итого</span>
              <span className="checkout-summary__total-value">{total.toLocaleString('ru-RU')} ₽</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default CheckoutPage
