import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const AUTOPLAY_INTERVAL = 6000

const slides = [
  {
    id: 1,
    href: '/catalog/rasprodazha',
    img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&h=700&fit=crop',
    label: 'СЕЗОННЫЙ',
    title: 'SALE',
    discount: '-90%',
    subtitle: 'КОСУХИ, ПАЛЬТО, БОМБЕРЫ, КУРТКИ',
  },
  {
    id: 2,
    href: '/catalog/new',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&h=700&fit=crop',
    label: 'НОВИНКИ',
    title: 'ВЕСНА 2025',
    discount: '',
    subtitle: 'ПЛАТЬЯ, ВЕРХНЯЯ ОДЕЖДА, ТРИКОТАЖ',
  },
  {
    id: 3,
    href: '/catalog/vesna',
    img: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1200&h=700&fit=crop',
    label: 'ВЕСНА',
    title: 'КОЛЛЕКЦИЯ',
    discount: '',
    subtitle: 'СВЕЖИЕ ОБРАЗЫ ДЛЯ СЕЗОНА',
  },
]

function MainSlider() {
  const [activeIndex, setActiveIndex] = useState(0)
  const autoplayRef = useRef(true)

  useEffect(() => {
    if (!autoplayRef.current) return
    const t = setInterval(() => {
      setActiveIndex((i) => (i + 1) % slides.length)
    }, AUTOPLAY_INTERVAL)
    return () => clearInterval(t)
  }, [activeIndex])

  const goTo = (idx) => {
    autoplayRef.current = false
    setActiveIndex(idx)
  }
  const goPrev = () => {
    autoplayRef.current = false
    setActiveIndex((i) => (i - 1 + slides.length) % slides.length)
  }
  const goNext = () => {
    autoplayRef.current = false
    setActiveIndex((i) => (i + 1) % slides.length)
  }

  return (
    <section className="home-banner-slider" aria-label="Промо-слайдер">
      <div
        className="home-banner-slider__inner"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="home-banner-slider__slide">
            <div
              className="home-banner-slider__img"
              style={{ backgroundImage: `url('${slide.img}')` }}
              role="img"
              aria-label=""
            />
            <div className="home-banner-slider__panel">
              <span className="home-banner-slider__label">{slide.label}</span>
              <h2 className="home-banner-slider__title">{slide.title}</h2>
              {slide.discount && <span className="home-banner-slider__title" style={{ marginTop: 0 }}>{slide.discount}</span>}
              <span className="home-banner-slider__subtitle">{slide.subtitle}</span>
              <Link to={slide.href} className="home-banner-slider__cta" style={{ marginTop: 24, display: 'inline-block', padding: '12px 24px', background: '#e53935', color: '#fff', textDecoration: 'none', borderRadius: 4, fontWeight: 600, fontSize: 14 }}>
                Смотреть
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div className="home-banner-slider__arrows">
        <button
          type="button"
          className="home-banner-slider__arrow"
          onClick={goPrev}
          aria-label="Предыдущий слайд"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <button
          type="button"
          className="home-banner-slider__arrow"
          onClick={goNext}
          aria-label="Следующий слайд"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>
      <div className="home-banner-slider__dots" role="tablist" aria-label="Слайды">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`home-banner-slider__dot ${i === activeIndex ? 'active' : ''}`}
            onClick={() => goTo(i)}
            role="tab"
            aria-selected={i === activeIndex}
            aria-label={`Слайд ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

export default MainSlider
