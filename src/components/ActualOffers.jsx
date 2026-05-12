import { useState } from 'react'
import { Link } from 'react-router-dom'
import { STOCK_IMAGES, PRODUCTS_TEMPLATE } from '../data/catalogData'
import HomeProductCard from './HomeProductCard'

const TABS = [
  { id: 'new', label: 'Новинка', href: '/catalog/new' },
  { id: 'hit', label: 'Хит', href: '/catalog' },
  { id: 'sale', label: 'Акция', href: '/catalog/rasprodazha' },
  { id: 'rec', label: 'Советуем', href: '/catalog' },
  { id: 'all', label: 'ВЕСЬ КАТАЛОГ', href: '/catalog' },
]

function makeHomeProducts(count = 8) {
  return Array.from({ length: count }, (_, i) => {
    const t = PRODUCTS_TEMPLATE[i % PRODUCTS_TEMPLATE.length]
    const price = t.price
    const doli = Math.round(price / 4)
    return {
      id: `home-${i + 1}`,
      name: t.name,
      price,
      doli,
      article: `${2154 + i}-${String(6 + (i % 10)).padStart(2, '0')}`,
      inStock: i % 3 === 0 ? 'Достаточно' : 'Много',
      image: t.image != null ? t.image : STOCK_IMAGES[i % STOCK_IMAGES.length],
    }
  })
}

const homeProducts = makeHomeProducts(8)

function ActualOffers() {
  const [activeTab, setActiveTab] = useState('new')
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <section className="home-actual">
      <div className="home-actual__head">
        <h2 className="home-actual__title">Актуальные предложения</h2>
        <div className="home-actual__tabs">
          {TABS.map((tab) => (
            tab.id === 'all' ? (
              <Link key={tab.id} to={tab.href} className="home-actual__tab home-actual__tab--all">{tab.label}</Link>
            ) : (
              <button
                key={tab.id}
                type="button"
                className={`home-actual__tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            )
          ))}
        </div>
      </div>
      <div className="home-actual__grid">
        {homeProducts.map((product) => (
          <div key={product.id} className="home-actual__card-cell">
            <HomeProductCard
              product={product}
              isHovered={hoveredId === product.id}
              onHover={(v) => setHoveredId(v ? product.id : null)}
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default ActualOffers
