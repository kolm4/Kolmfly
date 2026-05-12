import { useState, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useFavorites } from '../context/FavoritesContext'
import { FALLBACK_IMAGE } from '../data/catalogData'

const SIZES = ['40', '42', '44', '46', '48', '50', '52']
const CART_ICON = <svg width="20" height="18" viewBox="0 0 20 18"><path fill="currentColor" d="M6 18c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm10 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM6.2 3.2L7 6h10.4c.4 0 .8.2 1 .5.2.3.2.7 0 1l-3.2 5.8c-.3.5-.8.8-1.4.8H6.8l-.6 2h10v2H5.2c-1 0-1.8-.8-2-1.8L1.2 4.2H0V2h3.4l1.8-1.8z"/></svg>
const CHECK_ICON = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>

function HomeProductCard({ product, isHovered, onHover, showBadge = true }) {
  const doli = product.doli != null ? product.doli : Math.round(product.price / 4)
  const productUrl = `/product/${product.id}`
  const [selectedSize, setSelectedSize] = useState('44')
  const [adding, setAdding] = useState(false)
  const [justAdded, setJustAdded] = useState(false)
  const { items, addItem } = useCart()
  const { toggle: toggleFavorite, isFavorite } = useFavorites()
  const navigate = useNavigate()
  const inFavorites = isFavorite(product.id)

  const inCart = items.some((x) => x.id === product.id)
  const showInCart = inCart || justAdded

  const handleAddToCart = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    if (showInCart) {
      navigate('/cart')
      return
    }
    setAdding(true)
    addItem(product, selectedSize, 1)
    setTimeout(() => {
      setAdding(false)
      setJustAdded(true)
      setTimeout(() => setJustAdded(false), 2000)
    }, 400)
  }, [product, selectedSize, addItem, showInCart, navigate])

  return (
    <div
      className={`home-product-card ${isHovered ? 'home-product-card--hover' : ''}`}
      onMouseEnter={() => onHover?.(true)}
      onMouseLeave={() => onHover?.(false)}
    >
      <div className="home-product-card__img-wrap">
        <img src={product.image} alt="" className="home-product-card__img" width="600" height="800" loading="lazy" onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMAGE; }} />
        {product.oldPrice && (
          <span className="home-product-card__badge home-product-card__badge--sale">Акция</span>
        )}
        {showBadge && !product.oldPrice && (
          <span className="home-product-card__badge">Новинка</span>
        )}
        <div className="home-product-card__icons">
          <button type="button" className={`home-product-card__icon-btn home-product-card__icon-btn--fav ${inFavorites ? 'active' : ''}`} aria-label={inFavorites ? 'Убрать из избранного' : 'В избранное'} onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(product); }}>
            <svg width="16" height="14" viewBox="0 0 18 16"><path fill="currentColor" d="M9 15l-1.5-1.35C3.6 9.4 0 6.6 0 3.6 0 1.58 1.58 0 3.6 0c1.54 0 3.02.94 3.85 2.35C8.38.94 9.86 0 11.4 0 13.42 0 15 1.58 15 3.6c0 3-3.6 5.8-7.5 10.05L9 15z"/></svg>
          </button>
        </div>
      </div>
      <div className="home-product-card__body">
        <h3 className="home-product-card__title">
          <Link to={productUrl}>{product.name}</Link>
        </h3>
        <div className="home-product-card__meta">
          <span className="home-product-card__avail">{product.inStock}</span>
          <span>Арт.: {product.article}</span>
        </div>
        <div className="home-product-card__price-wrap">
          {product.oldPrice && (
            <span className="home-product-card__price-old">{product.oldPrice.toLocaleString('ru-RU')} руб.</span>
          )}
          <span className={`home-product-card__price ${product.oldPrice ? 'home-product-card__price--sale' : ''}`}>{product.price.toLocaleString('ru-RU')} руб.</span>
        </div>
        <div className="home-product-card__footer">
          <span className="home-product-card__doli">Долями по {doli} Р</span>
          <button
            type="button"
            className={`home-product-card__cart ${adding ? 'home-product-card__cart--adding' : ''} ${showInCart ? 'home-product-card__cart--in-cart' : ''}`}
            aria-label={showInCart ? 'Перейти в корзину' : 'В корзину'}
            onClick={handleAddToCart}
          >
            <span className="home-product-card__cart-icon home-product-card__cart-icon--cart">{CART_ICON}</span>
            <span className="home-product-card__cart-icon home-product-card__cart-icon--check">{CHECK_ICON}</span>
          </button>
        </div>
        <div className="home-product-card__sizes">
          <span className="home-product-card__size-label">Размер — {selectedSize}</span>
          <div className="home-product-card__size-btns">
            {SIZES.map((s) => (
              <button
                key={s}
                type="button"
                className={`home-product-card__size-btn ${s === selectedSize ? 'active' : ''}`}
                onClick={(e) => { e.stopPropagation(); setSelectedSize(s); }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomeProductCard
