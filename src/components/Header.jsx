import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useFavorites } from '../context/FavoritesContext'
import { searchProducts } from '../data/catalogData'

const menuItems = [
  { name: 'КАТАЛОГ', href: '/catalog', icon: 'burger' },
  { name: 'НОВИНКИ', href: '/catalog/new', icon: 'plus' },
  { name: 'ВЕСНА', href: '/catalog/vesna' },
  { name: 'ВЕРХНЯЯ ОДЕЖДА', href: '/catalog/verkhnyaya_odezhda' },
  { name: 'ПЛАТЬЯ', href: '/catalog/platja' },
  { name: 'ВЯЗАНЫЙ ТРИКОТАЖ', href: '/catalog/vyazanyy-trikotazh' },
  { name: 'СЕЗОННАЯ РАСПРОДАЖА', href: '/catalog/rasprodazha' },
  { name: 'ВСЁ ДО 990Р', href: '/catalog/mega_sale_do_990' },
]

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const searchRef = useRef(null)
  const navigate = useNavigate()
  const { isAuth, setAuthModalOpen } = useAuth()
  const { totalItems } = useCart()
  const { items: favItems } = useFavorites()
  const { totalItems: favCount } = useFavorites()
  const searchResults = searchQuery.trim() ? searchProducts(searchQuery, 6) : []

  useEffect(() => {
    function handleClickOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false)
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  return (
    <>
      <div className="header-city-line">
        <div className="maxwidth-theme">
          <span className="header-city-label">Ваш город:</span>
          <button type="button" className="header-city-name">Новосибирск</button>
        </div>
      </div>
      <div className="header_wrap visible-lg visible-md title-v1 index">
        <header id="header" className="header-v4-custom">
          <div className="header-wrapper header-v4">
            <div className="logo_and_menu-row with-search wide_search">
              <div className="logo-row paddings">
                <div className="maxwidth-theme">
                  <div className="row">
                    <div className="col-md-12 header-main-row">
                      <div className="logo-block pull-left floated">
                        <div className="logo">
                          <Link to="/">
                            <img src="/images/nk1d59ifrh10mat8hdzf2pyiia1b479r.png" alt="FLY" title="FLY" />
                          </Link>
                        </div>
                      </div>
                      <div className="search_wrap pull-left header-search-wide header-search-wrap" ref={searchRef}>
                        <div className="search-block inner-table-block">
                          <div className="search-wrapper">
                            <form className="search" onSubmit={(e) => { e.preventDefault(); setSearchOpen(false); navigate('/catalog'); }}>
                              <div className="search-input-div">
                                <input
                                  className="search-input"
                                  type="text"
                                  name="q"
                                  placeholder="Поиск"
                                  value={searchQuery}
                                  onChange={(e) => { setSearchQuery(e.target.value); setSearchOpen(true); }}
                                  onFocus={() => searchQuery.trim() && setSearchOpen(true)}
                                  autoComplete="off"
                                />
                              </div>
                              <div className="search-button-div">
                                <button className="btn btn-search" type="submit" name="s" value="Найти" aria-label="Найти">
                                  <i className="svg inline svg-inline-search2" aria-hidden="true">
                                    <svg width="17" height="17" viewBox="0 0 17 17"><path className="cls-1" d="M16.709,16.719a1,1,0,0,1-1.412,0l-3.256-3.287A7.475,7.475,0,1,1,15,7.5a7.433,7.433,0,0,1-1.549,4.518l3.258,3.289A1,1,0,0,1,16.709,16.719ZM7.5,2A5.5,5.5,0,1,0,13,7.5,5.5,5.5,0,0,0,7.5,2Z" /></svg>
                                  </i>
                                </button>
                              </div>
                            </form>
                          </div>
                        </div>
                        {searchOpen && searchQuery.trim() && (
                          <div className="header-search-dropdown">
                            {searchResults.length > 0 ? (
                              <ul className="header-search-dropdown__list">
                                {searchResults.map((p) => (
                                  <li key={p.id}>
                                    <Link to="/catalog" className="header-search-dropdown__item" onClick={() => { setSearchOpen(false); setSearchQuery(''); }}>
                                      <span className="header-search-dropdown__img" style={{ backgroundImage: `url(${p.image})` }} />
                                      <span className="header-search-dropdown__info">
                                        <span className="header-search-dropdown__name">{p.name}</span>
                                        <span className="header-search-dropdown__price">{p.price.toLocaleString('ru-RU')} ₽</span>
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <div className="header-search-dropdown__empty">Ничего не найдено</div>
                            )}
                          </div>
                        )}
                      </div>
                      <div className="right-icons pull-right">
                        <div className="header-phone-block">
                          <div className="phone with_dropdown">
                            <i className="svg inline svg-inline-phone" aria-hidden="true">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
                            </i>
                            <a className="dark-color no-decript" rel="nofollow" href="tel:+74996539747">+7 (499) 653-9747</a>
                          </div>
                          <div className="more_phone">
                            <span className="dark-color no-decript callback animate-load">ЗАКАЗАТЬ ЗВОНОК</span>
                          </div>
                        </div>
                        <div className="header-login">
                          {isAuth ? (
                            <Link to="/account" className="top-btn header-login-link">
                              <i className="svg inline svg-inline-person" aria-hidden="true">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                              </i>
                              <span>Личный кабинет</span>
                            </Link>
                          ) : (
                            <button type="button" className="top-btn header-login-link" onClick={() => setAuthModalOpen(true)}>
                              <i className="svg inline svg-inline-person" aria-hidden="true">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                              </i>
                              <span>войти</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="menu-row sliced middle-block bglight">
              <div className="maxwidth-theme">
                <div className="row">
                  <div className="col-md-12">
                    <div className="menu-only">
                      <div className="menu-inner">
                        <nav className="mega-menu sliced header-nav-custom">
                          <div className="header-nav-flex">
                            {menuItems.map((item) => (
                              <div key={item.name} className="header-nav-item">
                                <Link to={item.href}>
                                  {item.icon === 'burger' && (
                                    <i className="svg inline svg-inline-burger" aria-hidden="true">
                                      <svg width="16" height="12" viewBox="0 0 16 12"><path fill="currentColor" d="M0 1h16v2H0V1zm0 4h16v2H0V5zm0 4h16v2H0V9z"/></svg>
                                    </i>
                                  )}
                                  {item.icon === 'plus' && (
                                    <i className="svg inline svg-inline-plus" aria-hidden="true">
                                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
                                    </i>
                                  )}
                                  <span>{item.name}</span>
                                </Link>
                              </div>
                            ))}
                            <div className="header-nav-spacer" />
                            <div className="header-nav-icons">
                              <Link to="/favorites" className="wrap_icon header-wishlist" title="Избранное">
                                <i className="svg inline" aria-hidden="true">
                                  <svg width="18" height="16" viewBox="0 0 18 16"><path fill="currentColor" d="M9 15l-1.5-1.35C3.6 9.4 0 6.6 0 3.6 0 1.58 1.58 0 3.6 0c1.54 0 3.02.94 3.85 2.35C8.38.94 9.86 0 11.4 0 13.42 0 15 1.58 15 3.6c0 3-3.6 5.8-7.5 10.05L9 15z"/></svg>
                                </i>
                                <span className="header-counter">{favItems.length}</span>
                              </Link>
                              <Link to="/cart" className="wrap_icon header-cart" title="Корзина">
                                <i className="svg inline" aria-hidden="true">
                                  <svg width="20" height="18" viewBox="0 0 20 18"><path fill="currentColor" d="M6 18c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm10 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM6.2 3.2L7 6h10.4c.4 0 .8.2 1 .5.2.3.2.7 0 1l-3.2 5.8c-.3.5-.8.8-1.4.8H6.8l-.6 2h10v2H5.2c-1 0-1.8-.8-2-1.8L1.2 4.2H0V2h3.4l1.8-1.8z"/></svg>
                                </i>
                                <span className="header-counter">{totalItems}</span>
                              </Link>
                            </div>
                          </div>
                        </nav>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
      </div>
      <div id="mobileheader" className="visible-xs visible-sm">
        <div className="mobileheader-v4">
          <div className="burger pull-left" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <i className="svg inline svg-inline-burger dark" aria-hidden="true">
              <svg width="16" height="12" viewBox="0 0 16 12"><path className="cls-1" d="M872,958h-8a1,1,0,0,1-1-1h0a1,1,0,0,1,1-1h8a1,1,0,0,1,1,1h0A1,1,0,0,1,872,958Zm6-5H864a1,1,0,0,1,0-2h14A1,1,0,0,1,878,953Zm0-5H864a1,1,0,0,1,0-2h14A1,1,0,0,1,878,948Z" transform="translate(-863 -946)" /></svg>
            </i>
          </div>
          <div className="logo-block">
            <div className="logo">
              <Link to="/"><img src="/images/nk1d59ifrh10mat8hdzf2pyiia1b479r.png" alt="FLY" title="FLY" /></Link>
            </div>
          </div>
          <div className="right-icons pull-right">
            <button type="button" className="top-btn inline-search-show"><i className="svg inline svg-inline-search" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 17 17"><path className="cls-1" d="M16.709,16.719a1,1,0,0,1-1.412,0l-3.256-3.287A7.475,7.475,0,1,1,15,7.5a7.433,7.433,0,0,1-1.549,4.518l3.258,3.289A1,1,0,0,1,16.709,16.719ZM7.5,2A5.5,5.5,0,1,0,13,7.5,5.5,5.5,0,0,0,7.5,2Z" /></svg></i></button>
            <Link to="/" className="top-btn"><i className="svg inline svg-inline-phone" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 18 18"><path className="cls-1" d="M673.56,155.153c-4.179-4.179-6.507-7.88-2.45-12.3l0,0a3,3,0,0,1,4.242,0l1.87,2.55a3.423,3.423,0,0,1,.258,3.821l-0.006-.007c-0.744.7-.722,0.693,0.044,1.459l0.777,0.873c0.744,0.788.759,0.788,1.458,0.044l-0.009-.01a3.153,3.153,0,0,1,3.777.264l2.619,1.889a3,3,0,0,1,0,4.243C681.722,162.038,677.739,159.331,673.56,155.153Z" transform="translate(-669 -142)" /></svg></i></Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Header
