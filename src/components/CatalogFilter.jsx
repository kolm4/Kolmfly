import { Link } from 'react-router-dom'

const SORT_OPTIONS = [
  { label: 'По популярности (убывание)', sort: 'SHOWS', order: 'desc' },
  { label: 'По популярности (возрастание)', sort: 'SHOWS', order: 'asc' },
  { label: 'По цене (убывание)', sort: 'PRICE', order: 'desc' },
  { label: 'По цене (возрастание)', sort: 'PRICE', order: 'asc' },
  { label: 'По умолчанию (убывание)', sort: 'PROPERTY_CSORT', order: 'desc' },
  { label: 'По умолчанию (возрастание)', sort: 'PROPERTY_CSORT', order: 'asc' },
]

function CatalogFilter({ basePath = '/catalog/new' }) {
  return (
    <div className="filter-compact-block swipeignore">
      <div className="bx_filter bx_filter_vertical compact swipeignore">
        <div className="bx_filter_section clearfix">
          <form name="_form" action={basePath} method="get" className="smartfilter">
            <div className="bx_filter_parameters_box title">
              <div className="bx_filter_parameters_box_title filter_title">
                <i className="svg svg-inline-icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="10" viewBox="0 0 12 10">
                    <path className="cls-1" d="M574.593,665.783L570,670.4V674l-2-1v-2.6l-4.6-4.614a0.94,0.94,0,0,1-.2-1.354,0.939,0.939,0,0,1,.105-0.16,0.969,0.969,0,0,1,.82-0.269h9.747a0.968,0.968,0,0,1,.82.269,0.94,0.94,0,0,1,.087.132A0.945,0.945,0,0,1,574.593,665.783Zm-8.164.216L569,668.581,571.571,666h-5.142Z" transform="translate(-563 -664)" />
                  </svg>
                </i>
                <span className="font_upper_md font-bold">Фильтр</span>
                <i className="svg svg-inline-icon svg-close close-icons" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12.031" height="12" viewBox="0 0 12.031 12">
                    <path className="cls-1" d="M289.414,36.986l4.307,4.307a1,1,0,0,1-1.414,1.414L288,38.4l-4.307,4.307a1,1,0,0,1-1.415-1.414l4.308-4.307-4.294-4.294a1,1,0,0,1,1.414-1.414L288,35.572l4.294-4.294a1,1,0,0,1,1.414,1.414Z" transform="translate(-282 -31)" />
                  </svg>
                </i>
              </div>
            </div>
            <div className="bx_filter_parameters">
              <input type="hidden" name="del_url" id="del_url" value={basePath} />
              <div className="bx_filter_parameters_box bx_sort_filter active" data-expanded="Y" data-prop_code="aspro_filter_sort" data-property_id="ASPRO_FILTER_SORT">
                <div className="bx_filter_parameters_box_title"><div>Сортировка</div><i className="svg svg-inline-down colored_theme_hover_bg-el" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="5" height="3" viewBox="0 0 5 3"><path className="cls-1" d="M250,80h5l-2.5,3Z" transform="translate(-250 -80)" /></svg></i></div>
                <div className="bx_filter_block limited_block">
                  <div className="bx_filter_parameters_box_container">
                    <div className="bx_filter_select_container">
                      <div className="bx_filter_select_block">
                        <div className="bx_filter_select_text" data-role="currentOption">По популярности (убывание)</div>
                        <div className="bx_filter_select_arrow" />
                        <div className="bx_filter_select_popup" data-role="dropdownContent" style={{ display: 'none' }}>
                          <ul>
                            {SORT_OPTIONS.map((opt) => (
                              <li key={opt.label + opt.order}>
                                <Link to={`${basePath}?sort=${opt.sort}&order=${opt.order}`} className="sort_btn js-load-link darken">{opt.label}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="clb" />
                </div>
              </div>
              <div className="bx_filter_parameters_box prices">
                <div className="bx_filter_parameters_box_title title rounded3 box-shadow-sm">
                  <div>Цена</div>
                  <span className="delete_filter colored_theme_bg_hovered_hover" title="Очистить">
                    <svg xmlns="http://www.w3.org/2000/svg" width="8.031" height="8" viewBox="0 0 8.031 8"><path className="cls-1" d="M756.41,668.967l2.313,2.315a1,1,0,0,1-1.415,1.409L755,670.379l-2.309,2.312a1,1,0,0,1-1.414-1.409l2.312-2.315-2.281-2.284a1,1,0,1,1,1.414-1.409L755,667.555l2.277-2.281a1,1,0,1,1,1.414,1.409Z" transform="translate(-751 -665)" /></svg>
                  </span>
                  <i className="svg svg-inline-down colored_theme_hover_bg-el" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="5" height="3" viewBox="0 0 5 3"><path className="cls-1" d="M250,80h5l-2.5,3Z" transform="translate(-250 -80)" /></svg></i>
                </div>
                <div className="bx_filter_block">
                  <div className="price_block swipeignore">
                    <div className="bx_filter_parameters_box_title rounded3 prices">распродажная цена</div>
                    <div className="bx_filter_parameters_box_container numbers">
                      <div className="wrapp_all_inputs wrap_md">
                        <div className="wrapp_change_inputs iblock">
                          <div className="bx_filter_parameters_box_container_block">
                            <div className="bx_filter_input_container form-control bg">
                              <input className="min-price" type="text" name="MAX_SMART_FILTER_P2_MIN" defaultValue="" size="5" placeholder="1 090" />
                            </div>
                          </div>
                          <div className="bx_filter_parameters_box_container_block">
                            <div className="bx_filter_input_container form-control bg">
                              <input className="max-price" type="text" name="MAX_SMART_FILTER_P2_MAX" defaultValue="" size="5" placeholder="2 990" />
                            </div>
                          </div>
                          <span className="divider" />
                          <div style={{ clear: 'both' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bx_filter_button_box active clearfix" />
                </div>
              </div>
              <div className="bx_filter_parameters_box prop_type_L" data-prop_code="tsvet_standart" data-property_id="847">
                <div className="bx_filter_parameters_box_title title rounded3 box-shadow-sm">
                  <div className="text"><span>Цвет (Стандарт)</span><span className="count_selected" /></div>
                  <span className="delete_filter colored_theme_bg_hovered_hover" title="Очистить">
                    <svg xmlns="http://www.w3.org/2000/svg" width="8.031" height="8" viewBox="0 0 8.031 8"><path className="cls-1" d="M756.41,668.967l2.313,2.315a1,1,0,0,1-1.415,1.409L755,670.379l-2.309,2.312a1,1,0,0,1-1.414-1.409l2.312-2.315-2.281-2.284a1,1,0,1,1,1.414-1.409L755,667.555l2.277-2.281a1,1,0,1,1,1.414,1.409Z" transform="translate(-751 -665)" /></svg>
                  </span>
                  <i className="svg svg-inline-down colored_theme_hover_bg-el" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="5" height="3" viewBox="0 0 5 3"><path className="cls-1" d="M250,80h5l-2.5,3Z" transform="translate(-250 -80)" /></svg></i>
                </div>
                <div className="bx_filter_block">
                  <div className="bx_filter_parameters_box_container scrollblock">
                    <div className="filter label_block">
                      <input type="checkbox" value="Y" name="MAX_SMART_FILTER_847_1" id="MAX_SMART_FILTER_847_1" />
                      <label className="bx_filter_param_label last" htmlFor="MAX_SMART_FILTER_847_1"><span className="bx_filter_input_checkbox"><span className="bx_filter_param_text" title="Белый">Белый</span></span></label>
                    </div>
                    <div className="filter label_block">
                      <input type="checkbox" value="Y" name="MAX_SMART_FILTER_847_2" id="MAX_SMART_FILTER_847_2" />
                      <label className="bx_filter_param_label last" htmlFor="MAX_SMART_FILTER_847_2"><span className="bx_filter_input_checkbox"><span className="bx_filter_param_text" title="Чёрный">Чёрный</span></span></label>
                    </div>
                    <div className="filter label_block">
                      <input type="checkbox" value="Y" name="MAX_SMART_FILTER_847_3" id="MAX_SMART_FILTER_847_3" />
                      <label className="bx_filter_param_label last" htmlFor="MAX_SMART_FILTER_847_3"><span className="bx_filter_input_checkbox"><span className="bx_filter_param_text" title="Бежевый">Бежевый</span></span></label>
                    </div>
                  </div>
                  <div className="clb" />
                  <div className="bx_filter_button_box active clearfix" />
                </div>
              </div>
              <div className="bx_filter_parameters_box prop_type_L" data-prop_code="tip_odezhdy" data-property_id="209">
                <div className="bx_filter_parameters_box_title title rounded3 box-shadow-sm">
                  <div className="text"><span>Тип одежды</span><span className="count_selected" /></div>
                  <span className="delete_filter colored_theme_bg_hovered_hover" title="Очистить">
                    <svg xmlns="http://www.w3.org/2000/svg" width="8.031" height="8" viewBox="0 0 8.031 8"><path className="cls-1" d="M756.41,668.967l2.313,2.315a1,1,0,0,1-1.415,1.409L755,670.379l-2.309,2.312a1,1,0,0,1-1.414-1.409l2.312-2.315-2.281-2.284a1,1,0,1,1,1.414-1.409L755,667.555l2.277-2.281a1,1,0,1,1,1.414,1.409Z" transform="translate(-751 -665)" /></svg>
                  </span>
                  <i className="svg svg-inline-down colored_theme_hover_bg-el" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="5" height="3" viewBox="0 0 5 3"><path className="cls-1" d="M250,80h5l-2.5,3Z" transform="translate(-250 -80)" /></svg></i>
                </div>
                <div className="bx_filter_block">
                  <div className="bx_filter_parameters_box_container scrollblock">
                    <div className="filter label_block">
                      <input type="checkbox" value="Y" name="MAX_SMART_FILTER_209_1" id="MAX_SMART_FILTER_209_1" />
                      <label className="bx_filter_param_label" htmlFor="MAX_SMART_FILTER_209_1"><span className="bx_filter_input_checkbox"><span className="bx_filter_param_text" title="Платье">Платье</span></span></label>
                    </div>
                    <div className="filter label_block">
                      <input type="checkbox" value="Y" name="MAX_SMART_FILTER_209_2" id="MAX_SMART_FILTER_209_2" />
                      <label className="bx_filter_param_label" htmlFor="MAX_SMART_FILTER_209_2"><span className="bx_filter_input_checkbox"><span className="bx_filter_param_text" title="Блуза">Блуза</span></span></label>
                    </div>
                    <div className="filter label_block">
                      <input type="checkbox" value="Y" name="MAX_SMART_FILTER_209_3" id="MAX_SMART_FILTER_209_3" />
                      <label className="bx_filter_param_label" htmlFor="MAX_SMART_FILTER_209_3"><span className="bx_filter_input_checkbox"><span className="bx_filter_param_text" title="Кардиган">Кардиган</span></span></label>
                    </div>
                  </div>
                  <div className="clb" />
                  <div className="bx_filter_button_box active clearfix" />
                </div>
              </div>
              <button className="bx_filter_search_reset btn-link-text font_sxs colored_theme_text_with_hover hidden" type="reset" id="del_filter" name="del_filter">Очистить фильтр</button>
              <div className="bx_filter_button_box active hidden colored_theme_bg">
                <div className="bx_filter_block">
                  <div className="bx_filter_parameters_box_container">
                    <div className="filter-bnt-wrapper"><button className="bx_filter_search_button btn btn-default btn-lg btn-transparent round-ignore" type="submit" name="set_filter1">Показать</button></div>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CatalogFilter
