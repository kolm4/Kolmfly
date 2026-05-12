import { Link, useParams } from 'react-router-dom'
import { useOrders } from '../context/OrdersContext'

function OrderSuccessPage() {
  const { orderId } = useParams()
  const { getOrderById } = useOrders()
  const order = getOrderById(orderId)

  return (
    <div className="order-success-wrap">
      <div className="order-success-card">
        <div className="order-success-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        </div>
        <h1 className="order-success-title">Спасибо, ваш заказ принят</h1>
        {order && (
          <p className="order-success-number">
            Номер заказа: <strong>{order.number}</strong>
          </p>
        )}
        <p className="order-success-text">
          Мы свяжемся с вами в ближайшее время. Заказ можно отслеживать в личном кабинете в разделе «Заказы».
        </p>
        <div className="order-success-actions">
          <Link to="/account" className="order-success-btn order-success-btn--primary">Личный кабинет</Link>
          <Link to="/catalog" className="order-success-btn order-success-btn--outline">Продолжить покупки</Link>
        </div>
      </div>
    </div>
  )
}

export default OrderSuccessPage
