import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'

function FavoritesPage() {
  const { items, removeItem } = useFavorites()

  if (items.length === 0) {
    return (
      <div className="favorites-page middle">
        <div className="favorites-page__inner">
          <h1 className="favorites-page__title">Избранное</h1>
          <div className="favorites-page__empty">
            <svg className="favorites-page__empty-icon" width="64" height="64" viewBox="0 0 18 16" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M9 15l-1.5-1.35C3.6 9.4 0 6.6 0 3.6 0 1.58 1.58 0 3.6 0c1.54 0 3.02.94 3.85 2.35C8.38.94 9.86 0 11.4 0 13.42 0 15 1.58 15 3.6c0 3-3.6 5.8-7.5 10.05L9 15z"/></svg>
            <p className="favorites-page__empty-text">В избранном пока ничего нет</p>
            <Link to="/catalog" className="favorites-page__empty-btn">Перейти в каталог</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="favorites-page middle">
      <div className="favorites-page__inner">
        <h1 className="favorites-page__title">Избранное</h1>
        <div className="favorites-page__grid">
          {items.map((product) => (
            <div key={product.id} className="favorites-page__card">
              <Link to={`/product/${product.id}`} className="favorites-page__img-wrap">
                <img src={product.image} alt="" className="favorites-page__img" />
              </Link>
              <div className="favorites-page__info">
                <Link to={`/product/${product.id}`} className="favorites-page__name">{product.name}</Link>
                <div className="favorites-page__meta">Арт.: {product.article}</div>
                <div className="favorites-page__price-wrap">
                  {product.oldPrice && (
                    <span className="favorites-page__price-old">{product.oldPrice.toLocaleString('ru-RU')} руб.</span>
                  )}
                  <span className={`favorites-page__price ${product.oldPrice ? 'favorites-page__price--sale' : ''}`}>{product.price.toLocaleString('ru-RU')} руб.</span>
                </div>
              </div>
              <button type="button" className="favorites-page__remove" onClick={() => removeItem(product.id)} aria-label="Убрать из избранного">×</button>
            </div>
          ))}
        </div>
        <Link to="/catalog" className="favorites-page__continue">Продолжить покупки</Link>
      </div>
    </div>
  )
}

export default FavoritesPage
