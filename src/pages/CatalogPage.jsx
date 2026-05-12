import { useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { CATEGORIES, getProductsForPath, getCategoryByPath } from '../data/catalogData'
import HomeProductCard from '../components/HomeProductCard'

function CatalogPage() {
  const location = useLocation()
  const path = location.pathname
  const category = getCategoryByPath(path)
  const products = getProductsForPath(path)
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <>
      <div className="top-block-wrapper">
        <section className="page-top maxwidth-theme">
          <div id="navigation">
            <div className="breadcrumbs swipeignore" itemScope itemType="http://schema.org/BreadcrumbList">
              <div className="breadcrumbs__item" itemProp="itemListElement" itemScope itemType="http://schema.org/ListItem">
                <Link className="breadcrumbs__link" to="/" itemProp="item"><span itemProp="name" className="breadcrumbs__item-name font_xs">Главная</span><meta itemProp="position" content="1" /></Link>
              </div>
              <span className="breadcrumbs__separator" />
              <div className="breadcrumbs__item" itemProp="itemListElement" itemScope itemType="http://schema.org/ListItem">
                <span itemProp="name" className="breadcrumbs__item-name font_xs">Каталог</span><meta itemProp="position" content="2" />
              </div>
            </div>
          </div>
          <div className="topic">
            <div className="topic__inner">
              <div className="topic__heading">
                <h1 id="pagetitle">{category.name}</h1>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="wrapper_inner">
        <div className="container_inner clearfix">
          <div className="right_block wide_N catalog_page">
            <div className="middle">
              <div className="container">
                <div className="top-content-block" />
                <div className="main-catalog-wrapper clearfix">
                  <div className="section-content-wrapper with-leftblock">
                    <div className="js_wrapper_items">
                      <div className="js-load-wrapper">
                        <div className="right_block1 clearfix catalog1 compact" id="right_block_ajax">
                          <div className="inner_wrapper catalog-products-inner">
                            <div className="home-actual__grid">
                              {products.map((product) => (
                                <div key={product.id} className="home-actual__card-cell">
                                  <HomeProductCard
                                    product={product}
                                    isHovered={hoveredId === product.id}
                                    onHover={(v) => setHoveredId(v ? product.id : null)}
                                    showBadge={product.isNew}
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="left_block sticky-sidebar">
            <div className="sticky-sidebar__inner">
              <div className="menu_top_block catalog_block">
                <div className="slide-block">
                  <div className="slide-block__head title-menu font-bold colored_theme_hover_bg-block darken font_upper_md" data-id="MENU">
                    <i className="svg inline svg-inline-catalog" aria-hidden="true">
                      <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10"><path className="cls-1" d="M644,76a1,1,0,1,1-1,1A1,1,0,0,1,644,76Zm4,0a1,1,0,1,1-1,1A1,1,0,0,1,648,76Zm4,0a1,1,0,1,1-1,1A1,1,0,0,1,652,76Zm-8,4a1,1,0,1,1-1,1A1,1,0,0,1,644,80Zm4,0a1,1,0,1,1-1,1A1,1,0,0,1,648,80Zm4,0a1,1,0,1,1-1,1A1,1,0,0,1,652,80Zm-8,4a1,1,0,1,1-1,1A1,1,0,0,1,644,84Zm4,0a1,1,0,1,1-1,1A1,1,0,0,1,648,84Zm4,0a1,1,0,1,1-1,1A1,1,0,0,1,652,84Z" transform="translate(-643 -76)" /></svg>
                    </i>
                    ФИЛЬТР
                    <i className="svg svg-inline-down colored_theme_hover_bg-el" aria-hidden="true">
                      <svg xmlns="http://www.w3.org/2000/svg" width="8" height="5" viewBox="0 0 8 5"><path className="cls-1" d="M517.778,610.8a0.721,0.721,0,0,1-1.016,0L514,607.769l-2.79,3.028a0.715,0.715,0,1,1-1.01-1.011l3.273-3.552c0.009-.009.012-0.021,0.021-0.03a0.723,0.723,0,0,1,1.017,0,0.022,0.022,0,0,1,0,0l3.265,3.577A0.712,0.712,0,0,1,517.778,610.8Z" transform="translate(-510 -606)" /></svg>
                    </i>
                  </div>
                  <div className="slide-block__body">
                    <ul className="menu dropdown">
                      {CATEGORIES.map((cat) => (
                        <li key={cat.id} className={path === cat.path ? 'menu_item current' : 'menu_item'}>
                          <Link to={cat.path} className="dark_link option-font-bold font_sm"><span>{cat.name}</span></Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default CatalogPage
