import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const SIZES = ['40', '42', '44', '46', '48', '50', '52']

function ProductCard({ product }) {
  const [selectedSize, setSelectedSize] = useState('44')
  const { addItem } = useCart()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product, selectedSize, 1)
  }

  return (
    <div className="col-lg-4 col-md-4 col-sm-6 col-xs-6 col-xxs-12 item item-parent catalog-block-view__item item_block" data-id={product.id} data-product_type="3">
      <div className="basket_props_block" style={{ display: 'none' }} />
      <div className="catalog_item_wrapp catalog_item item_wrap main_item_wrapper product_image has-sku">
        <div className="inner_wrap TYPE_2">
          <div className="image_wrapper_block">
            <div className="stickers custom-font">
              {product.oldPrice && (
                <div><div className="sticker_sale font_sxs rounded2">Акция</div></div>
              )}
              {product.isNew && !product.oldPrice && (
                <div><div className="sticker_novinka font_sxs rounded2">Новинка</div></div>
              )}
            </div>
            <div className="like_icons block" data-size="2">
              <div className="wish_item_button">
                <span title="Отложить" data-quantity="1" className="wish_item to TYPE_1 rounded3 colored_theme_hover_bg" data-item={product.id} data-iblock="13" data-offers="Y" data-props="">
                  <i className="svg inline svg-inline-wish ncolor colored" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="13" viewBox="0 0 16 13"><path className="clsw-1" d="M506.755,141.6l0,0.019s-4.185,3.734-5.556,4.973a0.376,0.376,0,0,1-.076.056,1.838,1.838,0,0,1-1.126.357,1.794,1.794,0,0,1-1.166-.4,0.473,0.473,0,0,1-.1-0.076c-1.427-1.287-5.459-4.878-5.459-4.878l0-.019A4.494,4.494,0,1,1,500,135.7,4.492,4.492,0,1,1,506.755,141.6Zm-3.251-5.61A2.565,2.565,0,0,0,501,138h0a1,1,0,1,1-2,0h0a2.565,2.565,0,0,0-2.506-2,2.5,2.5,0,0,0-1.777,4.264l-0.013.019L500,145.1l5.179-4.749c0.042-.039.086-0.075,0.126-0.117l0.052-.047-0.006-.008A2.494,2.494,0,0,0,503.5,135.993Z" transform="translate(-492 -134)" /></svg></i>
                </span>
                <span title="В отложенных" data-quantity="1" className="wish_item in added TYPE_1 rounded3 colored_theme_bg" style={{ display: 'none' }} data-item={product.id} data-iblock="13"><i className="svg inline svg-inline-wish ncolor colored" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="13" viewBox="0 0 16 13"><path className="clsw-1" d="M506.755,141.6l0,0.019s-4.185,3.734-5.556,4.973a0.376,0.376,0,0,1-.076.056,1.838,1.838,0,0,1-1.126.357,1.794,1.794,0,0,1-1.166-.4,0.473,0.473,0,0,1-.1-0.076c-1.427-1.287-5.459-4.878-5.459-4.878l0-.019A4.494,4.494,0,1,1,500,135.7,4.492,4.492,0,1,1,506.755,141.6Zm-3.251-5.61A2.565,2.565,0,0,0,501,138h0a1,1,0,1,1-2,0h0a2.565,2.565,0,0,0-2.506-2,2.5,2.5,0,0,0-1.777,4.264l-0.013.019L500,145.1l5.179-4.749c0.042-.039.086-0.075,0.126-0.117l0.052-.047-0.006-.008A2.494,2.494,0,0,0,503.5,135.993Z" transform="translate(-492 -134)" /></svg></i></span>
              </div>
            </div>
            <div className="wrapp_one_click">
              <span className="rounded3 colored_theme_hover_bg one_click" data-item={product.id} data-iblockid="13" data-quantity="1" title="Купить в 1 клик"><i className="svg inline svg-inline-fw ncolor colored" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="16" viewBox="0 0 18 16"><path className="cls-1" d="M653,148H643a2,2,0,0,1-2-2v-3h2v3h10v-7h-1v2a1,1,0,1,1-2,0v-2H638a1,1,0,1,1,0-2h6v-1a4,4,0,0,1,8,0v1h1a2,2,0,0,1,2,2v7A2,2,0,0,1,653,148Zm-3-12a2,2,0,0,0-4,0v1h4v-1Zm-10,4h5a1,1,0,0,1,0,2h-5A1,1,0,0,1,640,140Z" transform="translate(-637 -132)" /></svg></i></span>
            </div>
            <div className="fast_view_button">
              <Link to={`/product/${product.id}`} className="rounded3 colored_theme_hover_bg" title="Быстрый просмотр"><i className="svg inline svg-inline-fw ncolor colored" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="12" viewBox="0 0 16 12"><path className="cls-1" d="M549,146a8.546,8.546,0,0,1-8.008-6,8.344,8.344,0,0,1,16.016,0A8.547,8.547,0,0,1,549,146Zm0-2a6.591,6.591,0,0,0,5.967-4,7.022,7.022,0,0,0-1.141-1.76,4.977,4.977,0,0,1-9.652,0,7.053,7.053,0,0,0-1.142,1.76A6.591,6.591,0,0,0,549,144Zm-2.958-7.246c-0.007.084-.042,0.159-0.042,0.246a3,3,0,1,0,6,0c0-.087-0.035-0.162-0.042-0.246A6.179,6.179,0,0,0,546.042,136.753Z" transform="translate(-541 -134)" /></svg></i></Link>
            </div>
            <div className="view_sale_block_wrapper">
              <div className="view_sale_block v2 grey init-if-visible" style={{ display: 'none' }}>
                <div className="icons"><div className="values"><span className="item"><i className="svg inline svg-inline-timer" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"><path className="cls-1" d="M380,435a10,10,0,1,1,10-10A10,10,0,0,1,380,435Zm0-18a8,8,0,1,0,8,8A8,8,0,0,0,380,417Zm2.264,11.7-1.745-1.781A1.973,1.973,0,0,1,380,427a1.994,1.994,0,0,1-1-3.723V420a1,1,0,0,1,2,0v3.277A1.994,1.994,0,0,1,382,425a1.958,1.958,0,0,1-.074.51l1.761,1.8a0.974,0.974,0,0,1,0,1.4A1.019,1.019,0,0,1,382.264,428.7Z" transform="translate(-370 -415)" /></svg></i></span></div></div>
                <div className="count_d_block"><span className="active_to hidden" /><span className="countdown values"><span className="item">0</span><span className="item">0</span><span className="item">0</span><span className="item">0</span></span></div>
                <div className="quantity_block"><div className="values"><span className="item"><span className="value">0</span><span className="text">шт</span></span></div></div>
              </div>
            </div>
            <Link to={`/product/${product.id}`} className="thumb">
              <span className="section-gallery-wrapper flexbox">
                <span className="section-gallery-wrapper__item _active">
                  <span className="section-gallery-wrapper__item-nav" />
                  <img className="lazy img-responsive" src={product.image} alt={product.name} title={product.name} loading="lazy" width="600" height="600" style={{ objectFit: 'cover' }} />
                </span>
              </span>
            </Link>
          </div>
          <div className="item_info">
            <div className="item_info--top_block">
              <div className="item-title">
                <Link to={`/product/${product.id}`} className="dark_link option-font-bold font_sm"><span>{product.name}</span></Link>
              </div>
              <div className="sa_block">
                <div className="item-stock ce_cmp_visible" data-id={product.id}><span className="icon stock" /><span className="value font_sxs">{product.inStock}</span></div>
                <div className="article_block" data-name="Арт." data-value={product.article}><div className="muted font_sxs">Арт.: {product.article}</div></div>
              </div>
            </div>
            <div className="item_info--bottom_block">
              <div className="cost prices clearfix">
                <div className="ce_cmp_visible">
                  <div className="price_matrix_wrapper">
                    {product.oldPrice && (
                      <div className="price price_old font_mxs" data-currency="RUB">
                        <span className="values_wrapper"><span><span className="price_value">{product.oldPrice.toLocaleString('ru-RU')}</span><span className="price_currency"> руб.</span></span></span>
                      </div>
                    )}
                    <div className={`price font-bold font_mxs ${product.oldPrice ? 'price_sale' : ''}`} data-currency="RUB" data-value={product.price}>
                      <span className="values_wrapper"><span><span className="price_value">{product.price.toLocaleString('ru-RU')}</span><span className="price_currency"> руб.</span></span></span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="footer_button has_offer_prop inner_content n-btn">
                <div className="counter_wrapp clearfix offer_buy_block ce_cmp_visible catalog-card-footer">
                  <div className="catalog-card-size">
                    <span className="catalog-card-size__label">Размер:</span>
                    <select
                      className="catalog-card-size__select"
                      value={selectedSize}
                      onChange={(e) => setSelectedSize(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {SIZES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="button_block catalog-card-actions">
                    <button type="button" className="btn btn-default catalog-card-cart" onClick={handleAddToCart} aria-label="В корзину" title="В корзину">
                      <svg width="20" height="18" viewBox="0 0 20 18"><path fill="currentColor" d="M6 18c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm10 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM6.2 3.2L7 6h10.4c.4 0 .8.2 1 .5.2.3.2.7 0 1l-3.2 5.8c-.3.5-.8.8-1.4.8H6.8l-.6 2h10v2H5.2c-1 0-1.8-.8-2-1.8L1.2 4.2H0V2h3.4l1.8-1.8z"/></svg>
                      <span>В корзину</span>
                    </button>
                    <Link className="btn btn-default basket read_more" to={`/product/${product.id}`}>Купить</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
