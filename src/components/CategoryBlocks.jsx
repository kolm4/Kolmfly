import { Link } from 'react-router-dom'

const categories = [
  { title: 'Верхняя одежда', path: '/catalog/verkhnyaya_odezhda', image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&h=750&fit=crop' },
  { title: 'Офис', path: '/catalog/aktualnye_obrazy', image: 'https://fly-line.ru//upload/iblock/a4a/c07vx8mh2qma5t9xm8oon4o8pc67j25u.jpg' },
  { title: 'Платья', path: '/catalog/platja', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=750&fit=crop' },
  { title: 'Вязаный трикотаж', path: '/catalog/vyazanyy-trikotazh', image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=750&fit=crop' },
]

function CategoryBlocks() {
  return (
    <section className="home-category-cards">
      <div className="home-category-grid">
        {categories.map((cat) => (
          <div key={cat.title} className="home-category-card">
            <div className="home-category-card__img" style={{ backgroundImage: `url('${cat.image}')` }} />
            <div className="home-category-card__overlay" />
            <span className="home-category-card__label">{cat.title}</span>
            <Link to={cat.path} title={cat.title} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default CategoryBlocks
