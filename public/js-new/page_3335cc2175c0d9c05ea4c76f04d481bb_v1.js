
; /* Start:"a:4:{s:4:"full";s:84:"/bitrix/templates/aspro_max/components/bitrix/catalog/main/script.js?165701158620084";s:6:"source";s:68:"/bitrix/templates/aspro_max/components/bitrix/catalog/main/script.js";s:3:"min";s:0:"";s:3:"map";s:0:"";}"*/
function setNewHeader(obOffer) {
  var ratingHtml = (priceHtml = imgHtml = skuHtml = buttonHtml = "");

  if (arMaxOptions["THEME"]["SHOW_HEADER_GOODS"] != "Y" || !$(".main-catalog-wrapper.details").length) return;

  $("#headerfixed").addClass("with-product");

  if ($(".product-info-headnote .rating").length) {
    //show rating
    ratingHtml =
      '<div class="votes_block nstar' +
      (arAsproOptions["THEME"]["REVIEWS_VIEW"] == "EXTENDED" ? " pointer" : "") +
      '"><div class="ratings"><div class="inner_rating"';
    var inner = $(".product-info-headnote .rating .inner_rating");
    if (inner.length && inner.attr("title") !== undefined) {
      ratingHtml += 'title="' + inner.attr("title");
    }
    ratingHtml += '">';

    $(".product-info-headnote .rating .inner_rating > div").each(function (index) {
      var index_title = index + 1;
      ratingHtml += '<div class="item-rating ' + ($(this).hasClass("filed") ? "filed" : "");
      if (inner.attr("title") === undefined) {
        ratingHtml += '" title="' + index_title;
      }
      ratingHtml += '">' + $(this).html() + "</div>";
    });

    ratingHtml += "</div></div></div>";

    if ($(".product-info-headnote .rating span").length) {
      ratingHtml += $(".product-info-headnote .rating span")[0].outerHTML;
    }
  }
  if ($('div *[itemprop="offers"]').length) {
    //show price
    /*if($('.cost.detail .js_price_wrapper').length)
		{
			priceHtml = $('.cost.detail .js_price_wrapper .price_matrix_wrapper').html();
		}
		else
		{
			if($('.cost.detail .price_group.min').length)
				priceHtml = $('.cost.detail .price_group.min').html();
			else if($('.cost.detail .price_matrix_wrapper').length)
				priceHtml = $('.cost.detail .price_matrix_wrapper').html();
		}*/

    if (
      typeof obOffer == "undefined" &&
      BX.util.object_search_key("ASPRO_ITEM_POPUP_PRICE", BX.message) &&
      BX.message("ASPRO_ITEM_POPUP_PRICE") == "Y"
    ) {
      var obOffer = {
        SHOW_POPUP_PRICE: false,
        PRICES_COUNT: BX.message("ASPRO_ITEM_PRICES"),
      };
      if (BX.util.object_search_key("ASPRO_ITEM_PRICE_MATRIX", BX.message)) {
        obOffer.USE_PRICE_COUNT = true;
        obOffer.PRICE_MATRIX_HTML = BX.message("ASPRO_ITEM_PRICE_MATRIX");
      } else if (BX.util.object_search_key("ASPRO_ITEM_PRICE", BX.message)) {
        obOffer.PRICES_HTML = BX.message("ASPRO_ITEM_PRICE");
      }
    }

    if (typeof obOffer !== "undefined") {
      if (
        !obOffer.SHOW_POPUP_PRICE &&
        (("PRICES_COUNT" in obOffer && obOffer.PRICES_COUNT > 1) ||
          ("PRICES" in obOffer && Object.keys(obOffer.PRICES).length > 1) ||
          ("ITEM_PRICES" in obOffer && Object.keys(obOffer.ITEM_PRICES).length > 1))
      ) {
        var bPriceCount = obOffer.USE_PRICE_COUNT && obOffer.PRICE_MATRIX_HTML,
          topPrice = "";

        if (bPriceCount) {
          if ($("div:not(.adaptive-block)>.cost.detail .with_matrix:visible").length) {
            topPrice = $("div:not(.adaptive-block)>.cost.detail .with_matrix:visible").html();
          } else {
            topPrice = '<div class="prices-wrapper">' + $("div:not(.adaptive-block)>.cost.detail").html() + "</div>";
          }
        } else {
          topPrice = '<div class="prices-wrapper">' + obOffer.PRICES_HTML + "</div>";
        }

        priceHtml = '<div class="with_matrix pl with_old price_matrix_wrapper">' + topPrice + "</div>";
        priceHtml += '<div class="js_price_wrapper">';
        priceHtml +=
          '<div class="js-info-block rounded3">' +
          '<div class="block_title text-upper font_xs font-bold">' +
          BX.message("PRICES_TYPE") +
          '<i class="svg inline  svg-inline-close" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"><path data-name="Rounded Rectangle 114 copy 3" class="cccls-1" d="M334.411,138l6.3,6.3a1,1,0,0,1,0,1.414,0.992,0.992,0,0,1-1.408,0l-6.3-6.306-6.3,6.306a1,1,0,0,1-1.409-1.414l6.3-6.3-6.293-6.3a1,1,0,0,1,1.409-1.414l6.3,6.3,6.3-6.3A1,1,0,0,1,340.7,131.7Z" transform="translate(-325 -130)"></path></svg></i>' +
          "</div>" +
          '<div class="block_wrap">' +
          '<div class="block_wrap_inner prices srollbar-custom">';

        if (bPriceCount) {
          priceHtml += obOffer.PRICE_MATRIX_HTML;
        } else if (obOffer.PRICES_HTML) {
          priceHtml += obOffer.PRICES_HTML;
        }

        priceHtml += '<div class="more-btn text-center"></div>';
        priceHtml += "</div></div></div>";
        priceHtml +=
          '<div class="js-show-info-block more-item-info rounded3 bordered-block text-center"><i class="svg inline  svg-inline-fw" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="8" height="2" viewBox="0 0 8 2"><path id="Ellipse_292_copy_3" data-name="Ellipse 292 copy 3" class="cls-1" d="M320,4558a1,1,0,1,1-1,1A1,1,0,0,1,320,4558Zm-3,0a1,1,0,1,1-1,1A1,1,0,0,1,317,4558Zm6,0a1,1,0,1,1-1,1A1,1,0,0,1,323,4558Z" transform="translate(-316 -4558)"></path></svg></i></div>';
        priceHtml += "</div>";
      } else {
        priceHtml = $("div:not(.adaptive-block)>.cost.detail").html();
      }
    } else {
      priceHtml = $("div:not(.adaptive-block)>.cost.detail").html();
    }
  }

  if ($(".product-info .complect_prices_block").length) {
    //show price complect
    priceHtml = $(".cost.detail").html();
  }

  let bonusHtml = '';
  let bonusBlockDetail = $("div:not(.adaptive-block)>.cost.detail ~ .bonus-system-block");
  if (bonusBlockDetail.length) { 
    bonusHtml = bonusBlockDetail[0].outerHTML;
  }

  if ($("#photo-sku").length) {
    //show img
    imgSrc = $("#photo-sku .product-detail-gallery__picture.one").attr("src")
      ? $("#photo-sku .product-detail-gallery__picture.one").attr("src")
      : $("#photo-sku .product-detail-gallery__picture").data("src")
      ? $("#photo-sku .product-detail-gallery__picture").data("src")
      : $("#photo-sku .product-detail-gallery__picture").attr("src");
  } else if ($(".product-detail-gallery__slider #photo-0").length) {
    imgSrc = $(".product-detail-gallery__slider #photo-0 .product-detail-gallery__picture").data("src")
      ? $(".product-detail-gallery__slider #photo-0 .product-detail-gallery__picture").data("src")
      : $(".product-detail-gallery__slider #photo-0 .product-detail-gallery__picture").attr("src");
  }
  //show button
  if ($(".slide_offer").length) {
    if($('.product-container .buy_block .to-order').length) {
      buttonHtml = '<span class="buy_block">' + 
        $('.product-container .buy_block .to-order').clone().wrap('<div/>').parent().html().replace('btn-lg', 'btn-sm') +
      '</span>';
    }else if($('.product-container .buy_block .to-subscribe').length){
      buttonHtml = '<span class="buy_block">' + 
        $('.product-container .buy_block .to-subscribe').clone().wrap('<div/>').parent().html().replace('btn-lg', 'btn-sm') +
        $('.product-container .buy_block .in-subscribe').clone().wrap('<div/>').parent().html().replace('btn-lg', 'btn-sm') +
      '</span>';
    }else if ($('.product-container .buy_block .btn').length) {
      buttonHtml =
        '<span class="buy_block"><span class="btn btn-default btn-sm slide_offer more stay_on_page type_block' +
        ($(".product-container .buy_block .offer_buy_block .btn").hasClass("has_prediction") ? " has_prediction" : "") +
        '">' +
        ($(".product-container .buy_block .offer_buy_block .in-cart").is(":visible")
          ? $(".product-container .buy_block .offer_buy_block .in-cart").html()
          : BX.message("MORE_INFO_SKU")) +
        "</span></span>";
    }
  } else if ($(".buy_block .sku_props").length) {
    if($('.product-container .buy_block .to-order').length) {
      buttonHtml = '<span class="buy_block">' + 
        $('.product-container .buy_block .to-order').clone().wrap('<div/>').parent().html().replace('btn-lg', 'btn-sm') +
      '</span>';
    }else if($('.product-container .buy_block .to-subscribe').length){
      buttonHtml = '<span class="buy_block">' + 
        $('.product-container .buy_block .to-subscribe').clone().wrap('<div/>').parent().html().replace('btn-lg', 'btn-sm') +
        $('.product-container .buy_block .in-subscribe').clone().wrap('<div/>').parent().html().replace('btn-lg', 'btn-sm') +
      '</span>';
    }else if ($('.product-container .buy_block .btn').length) {
      buttonHtml =
        '<span class="buy_block"><span class="btn btn-default btn-sm more type_block' +
        ($(".product-container .buy_block .offer_buy_block .btn").hasClass("has_prediction") ? " has_prediction" : "") +
        '">' +
        ($(".product-container .buy_block .offer_buy_block .in-cart").is(":visible")
          ? $(".product-container .buy_block .offer_buy_block .in-cart").html()
          : BX.message("MORE_INFO_SKU")) +
        "</span></span>";
    }
    // buttonHtml = $('.buy_block .button_block').html().replace(/btn-lg/g, 'btn-sm more ww');
  } else if ($(".buy_block .button_block").length) {
    buttonHtml = $(".buy_block .button_block")
      .html()
      .replace(/btn-lg/g, "btn-sm");
  }

  if ($(".product-info .complect_prices_block").length) {
    //show price complect
    buttonHtml = $(".buy_complect_wrap").html();
  }

  if ($(".sku_props .bx_catalog_item_scu > div").length) {
    var skuHtmlTmp = "";
    $(".product-container .sku_props .bx_catalog_item_scu > .item_wrapper > div").each(function () {
      var _this = $(this),
        li_block = _this.find("li.active"),
        select_block = _this.find("select");
      if (li_block.length) {
        skuHtmlTmp +=
          '<div class="bx_catalog_item_scu"><div class="bx_scu"><div class="' +
          _this.attr("class") +
          '"><ul><li class="active" title="' +
          li_block.attr("title") +
          '">' +
          li_block.html() +
          "</li></ul></div></div></div>";
      } else if (select_block.length) {
        if (select_block.find("option:selected").data("img_src") !== undefined) {
          skuHtmlTmp +=
            '<div class="bx_catalog_item_scu"><div class="bx_scu"><div class="bx_item_detail_scu"><ul><li class="active" title="' +
            select_block.val() +
            '"><span class="cnt1"><span class="cnt_item" style="background-image:url(' +
            select_block.find("option:selected").data("img_src") +
            ')"></span></span></li></ul></div></div></div>';
        } else {
          skuHtmlTmp +=
            '<div class="bx_catalog_item_scu"><div class="bx_scu"><div class="' +
            _this.attr("class") +
            '"><ul><li class="active"><span class="cnt">' +
            select_block.val() +
            "</span></li></ul></div></div></div>";
        }
      }
    });
    skuHtml = skuHtmlTmp.replace(/mCustomScrollbar/g, "");
  }
  // setTimeout(function(){
  $("#headerfixed .logo-row").html(
    '<div class="ajax_load">' +
      '<div class="table-view flexbox flexbox--row">' +
      '<div class="table-view__item item main_item_wrapper">' +
      '<div class="table-view__item-wrapper item_info catalog-adaptive flexbox flexbox--row">' +
      '<div class="item-foto">' +
      '<div class="item-foto__picture">' +
      '<img src="' +
      imgSrc +
      '" />' +
      "</div>" +
      "</div>" +
      '<div class="item-info">' +
      '<div class="item-title">' +
      "<span>" +
      $("#pagetitle").text() +
      "</span>" +
      "</div>" +
      '<div class="wrapp_stockers sa_block">' +
      ($(".product-info-headnote .rating").length ? '<div class="rating sm-stars">' + ratingHtml + "</div>" : "") +
      ($(".quantity_block_wrapper .item-stock:visible").length
        ? '<div class="item-stock">' + $(".quantity_block_wrapper .item-stock:visible").html() + "</div>"
        : "") +
      "</div>" +
      "</div>" +
      '<div class="item-actions flexbox flexbox--row">' +
      '<div class="item-price">' +
      '<div class="cost prices ' +
      ($(".cost.detail.sku_matrix").length ? "sku_matrix" : "") +
      '">' +
      priceHtml +
      "</div>" +
      bonusHtml +
      "</div>" +
      '<div class="item-sku">' +
      '<div class="but-cell flexbox flexbox--row sku_props">' +
      skuHtml +
      "</div>" +
      "</div>" +
      '<div class="item-buttons">' +
      '<div class="but-cell">' +
      buttonHtml +
      "</div>" +
      "</div>" +
      ($(".product-info .like_icons").length
        ? '<div class="item-icons s_' +
          $(".product-info .like_icons").data("size") +
          '"><div class="like_icons list static icons long">' +
          $(".product-info .like_icons").html() +
          "</div></div>"
        : "") +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>"
  );
  // },5000)

  InitLazyLoad();
  InitScrollBar();

  if (typeof obMaxPredictions === "object") {
    obMaxPredictions.showAll();
  }
}

BX.addCustomEvent("onWindowResize", function (eventdata) {
  if (window.predictionWindow && typeof window.predictionWindow.close === "function") {
    window.predictionWindow.close();
  }
});

$(document).on("click", ".ordered-block.goods .tabs li", function () {
  setTimeout(sliceItemBlockSlide, 5);
});

$(document).on("click", ".item-stock .store_view", function () {
  scroll_block($(".js-store-scroll"), $("a[href=#stores]"));
});

$(document).on(
  "click",
  ".blog-info__rating--top-info, #headerfixed .wproducts .wrapp_stockers .rating .votes_block",
  function () {
    var reviews = $(".reviews.EXTENDED");
    if (reviews.length) {
      //scroll_block($('.js-store-scroll'), $('.ordered-block .nav-tabs a[href="#reviews"]'));
      var tabsBlock = $(".ordered-block.tabs-block");
      var blockToScroll = tabsBlock.length ? tabsBlock : reviews;
      scroll_block(blockToScroll, $('.ordered-block .nav-tabs a[href="#reviews"]'));
    }
  }
);

$(document).on("click", ".table-view__item--has-stores .item-stock .value", function () {
  $(this).closest(".table-view__item-wrapper").find(".stores-icons .btn").trigger("click");
});

$(document).on("click", "#headerfixed .item-buttons .more:not(.stay_on_page)", function () {
  if ($(".product-container .buy_block .offer_buy_block .to-cart").is(":visible")) {
    $(".product-container .buy_block .offer_buy_block .to-cart").trigger("click");
  } else if ($(".middle-info-wrapper .to-cart").is(":visible")) {
    $(".middle-info-wrapper .to-cart").trigger("click");
  } else if ($(".product-side .to-cart").is(":visible")) {
    $(".product-side .to-cart").trigger("click");
  } else {
    location.href = arAsproOptions["PAGES"]["BASKET_PAGE_URL"];
  }
});

$(document).on("click", "#headerfixed .item-actions .bx_catalog_item_scu", function () {
  var offset = 0;
  offset = $(".product-container .sku_props .bx_catalog_item_scu").offset().top;

  $("body, html").animate({ scrollTop: offset - 150 }, 500);
});

$(document).on("click", ".stores-title .stores-title__list", function () {
  var _this = $(this);
  _this.siblings().removeClass("stores-title--active");
  _this.addClass("stores-title--active");

  $(".stores_block_wrap .stores-amount-list").removeClass("stores-amount-list--active");
  $(".stores_block_wrap .stores-amount-list:eq(" + _this.index() + ")").addClass("stores-amount-list--active").queue(function(){
    if (_this.hasClass("stores-title--map")) {
      if (typeof map !== "undefined") {
        map.container.fitToViewport();
        if (typeof clusterer !== "undefined" && !$(this).find(".detail_items").is(":visible")) {
          map.setBounds(clusterer.getBounds(), {
            zoomMargin: 40,
            // checkZoomRange: true
          });
        }
      }
    }
  });
});

$(document).on("click", ".info_ext_block .title", function () {
  var _this = $(this);
  _this.toggleClass("opened");
  _this.next().slideToggle();
});

$(document).on("click", ".stores-icons .btn", function () {
  var _this = $(this),
    block = _this.closest(".table-view__item-wrapper").next(),
    bVisibleblock = block.is(":visible"),
    animate = bVisibleblock ? "slideUp" : "slideDown";

  if (!_this.hasClass("clicked")) {
    _this.addClass("clicked");

    block.velocity("stop").velocity(animate, {
      duration: 400,
      // delay: 250,
      begin: function () {
        _this.toggleClass("closed");
      },
      complete: function () {
        _this.removeClass("clicked");
        // InitLazyLoad();
      },
    });
  }
});

var checkFilterLandgings = function () {
  if ($(".top-content-block .with-filter .with-filter-wrapper").length) {
    var bActiveClass = false;
    if ($("#mobilefilter .with-filter-wrapper").length) {
      if ($("#mobilefilter .with-filter-wrapper .bx_filter_parameters_box").hasClass("active")) {
        bActiveClass = true;
      }
      $("#mobilefilter .with-filter-wrapper").empty();
      $(".top-content-block .with-filter .with-filter-wrapper").prependTo($("#mobilefilter .with-filter-wrapper"));
    } else {
      $(".top-content-block .with-filter .with-filter-wrapper").prependTo($("#mobilefilter .bx_filter_parameters"));
    }
    if ($("#mobilefilter .bx_filter_parameters .landings-list__item--active").length || bActiveClass) {
      $("#mobilefilter .with-filter-wrapper .bx_filter_parameters_box").addClass("active");
    }
    $("#mobilefilter .scrollbar").scrollTop(0);
    if ($("#mobilefilter .bx_filter_parameters.scroll-init").length) {
      $("#mobilefilter .bx_filter_parameters.scroll-init").mCustomScrollbar("scrollTo", 0);
    }
  }
};

function setFixedBuyBlock() {
  try {
    var fixedMobile = arAsproOptions.THEME["FIXED_BUY_MOBILE"] == "Y";

    if (fixedMobile) {
      var buyBlock = $(".product-action .buy_block");
      var counterWrapp = $(".product-action .counter_wrapp:not(.services_counter)");

      if (buyBlock.length && counterWrapp.length && !$(".list-offers.ajax_load").length) {
        if (window.matchMedia("(max-width: 767px)").matches) {
          if (buyBlock.data("hasCatalog") === undefined) {
            var hasCatalog = buyBlock.hasClass("catalog_block");
            buyBlock.data("hasCatalog", hasCatalog);
          }
          buyBlock.addClass("catalog_block");

          if (counterWrapp.data("hasList") === undefined) {
            var hasList = counterWrapp.hasClass("list");
            counterWrapp.data("hasList", hasList);
          }
          counterWrapp.removeClass("list").addClass("fixed");
        } else {
          if (buyBlock.data("hasCatalog") !== undefined && !buyBlock.data("hasCatalog")) {
            buyBlock.removeClass("catalog_block");
          }

          if (counterWrapp.data("hasList") !== undefined && counterWrapp.data("hasList")) {
            counterWrapp.addClass("list");
          }
          counterWrapp.removeClass("fixed");
        }
      }
    }
  } catch (e) {}
}

$(document).ready(function () {
  lazyLoadPagenBlock();
  BX.addCustomEvent("onWindowResize", function () {
    setFixedBuyBlock();
  });
  setFixedBuyBlock();

  $(document)
    .find(".catalog_detail [class^=bx_item_detail] [class*=_scroller_container]")
    .mCustomScrollbar({
      mouseWheel: {
        scrollAmount: 150,
        preventDefault: true,
      },
    });
});

$(document).on("change", "input.complect_checkbox_item", function () {
  setNewPriceComplect();
});

function setNewPriceComplect() {
  var allCheckbox = $(".complect_main_wrap .complect_checkbox_item:checked");
  var newPrice = 0;
  allCheckbox.each(function () {
    var th = $(this).closest(".catalog-block-view__item").find(".button_block .to-cart");
    var thPrice = th.attr("data-value");
    var thQuantity = th.attr("data-quantity");
    if (thPrice > 0 && thQuantity > 0) {
      newPrice += thPrice * thQuantity;
    }
  });
  $(".complect_price_value").html(newPrice.toLocaleString("ru"));
  //console.log(newPrice);
}

BX.addCustomEvent("onCompleteAction", function (eventdata) {
  if (eventdata.action === "ajaxContentLoaded" || eventdata.action === "jsLoadBlock") {
    if (typeof window.tableScrollerOb === "object" && window.tableScrollerOb) {
      window.tableScrollerOb.toggle();
    }
  }
});

/* End */
;
; /* Start:"a:4:{s:4:"full";s:86:"/bitrix/components/aspro/smartseo.tags.max/templates/.default/script.js?16570115783114";s:6:"source";s:71:"/bitrix/components/aspro/smartseo.tags.max/templates/.default/script.js";s:3:"min";s:0:"";s:3:"map";s:0:"";}"*/
$(document).ready(function(){
	$(document).on('click', '.landings-list__item--js-more', function(){
		if(!$(this).closest('.from_smartseo').length){
			return;
		}

		var $this = $(this),
			block = $this.find('> span'),
			dataOpened = $this.data('opened'),
			thisText = block.text()
			dataText = block.data('text'),
			showCount = $this.data('visible')
			item = $this.closest('.landings-list__info').find('.landings-list__item.hidden').get();

		var items = item.filter(function(item1, index){
			return ++index <= showCount
		});

		if(items){
			var lastVisibleIndex = 0;

			items.forEach(function(item, index){
				$(item).removeClass('hidden');
				lastVisibleIndex = $(item).index();
			});

			if (lastVisibleIndex) {
				// show group breaks
				$this.closest('.landings-list__info').find('.landings-list__break').each(function(){
					if ($(this).index() < lastVisibleIndex) {
						$(this).removeClass('hidden');
					}
				});
			}
		}

		if(!item.length){
			$this.closest('.landings-list__info').find('.landings-list__item.js-hidden,.landings-list__break').addClass('hidden');
			block.data('text', thisText).text(dataText);
			$this.removeClass('opened').data('opened', 'N');
		}
		else if(item.length <= showCount){
			block.data('text', thisText).text(dataText);
			$this.addClass('opened').data('opened', 'Y');
		}
	});

	$(document).on('click', '.landings-list__clear-filter', function(){
		if(!$(this).closest('.from_smartseo').length){
			return;
		}

		$('.bx_filter_search_reset').trigger('click');
	});

	$(document).on('click', 'a.landings-list__name', function(e){
		if(!$(this).closest('.from_smartseo').length){
			return;
		}

		var _this = $(this);

		if(_this.closest('.no_ajax.landings_list_wrapper').length){
			return true;
		}

		e.preventDefault();

		if(_this.attr('href')){

			$.ajax({
				url:_this.attr('href'),
				type: "GET",
				data: {'ajax_get':'Y', 'ajax_get_filter':'Y', 'from_smartseo':'Y'},
				success: function(html){
					// $('#right_block_ajax').html($(html).find('#right_block_ajax').html());
					// $('.top-content-block').html($(html).find('.top-content-block').html());

					var ajaxBreadCrumb = $('.ajax_breadcrumb .breadcrumbs', html);
					if(ajaxBreadCrumb.length){
						$('#navigation').html(ajaxBreadCrumb);
					}					
					
					$('.right_block.catalog_page .container').html(html);
					$('.ajax_breadcrumb').remove();

					CheckTopMenuFullCatalogSubmenu();

					BX.onCustomEvent('onAjaxSuccessFilter');

					checkFilterLandgings()

					var eventdata = {action:'jsLoadBlock'};
					BX.onCustomEvent('onCompleteAction', [eventdata, this]);

					InitScrollBar();

					if(window.History.enabled || window.history.pushState != null){
						window.History.replaceState( null, document.title, decodeURIComponent(_this.attr('href')) );
					}
					else{
						location.href = _this.attr('href');
					}

					if(typeof Ya.share2 == 'function'){
						var myShare = document.querySelector('.ya-share2');
						Ya.share2(myShare, {
							content: {
								url: _this.attr('href')    
							}
						});
					}
				}
			});
			
		}
	});
});
/* End */
;
; /* Start:"a:4:{s:4:"full";s:94:"/bitrix/templates/aspro_max/components/bitrix/news.list/landings_list/script.js?16355314112516";s:6:"source";s:79:"/bitrix/templates/aspro_max/components/bitrix/news.list/landings_list/script.js";s:3:"min";s:0:"";s:3:"map";s:0:"";}"*/
$(document).ready(function(){
	$(document).on('click', '.landings-list__item--js-more', function(){
		if($(this).closest('.from_smartseo').length){
			return;
		}

		var $this = $(this),
			block = $this.find('> span'),
			dataOpened = $this.data('opened'),
			thisText = block.text()
			dataText = block.data('text'),
			showCount = $this.data('visible')
			item = $this.closest('.landings-list__info').find('.landings-list__item.hidden').get();

		var items = item.filter(function(item1, index){
			return ++index <= showCount
		})
		if (items) {
			items.forEach(function(item, index){
				$(item).removeClass('hidden');
			})
		}
		if (!item.length) {
			$this.closest('.landings-list__info').find('.landings-list__item.js-hidden').addClass('hidden');
			block.data('text', thisText).text(dataText);
			$this.removeClass('opened').data('opened', 'N');
		} else if (item.length <= showCount) {
			block.data('text', thisText).text(dataText);
			$this.addClass('opened').data('opened', 'Y');
		}
	});

	$(document).on('click', '.landings-list__clear-filter', function(){
		if($(this).closest('.from_smartseo').length){
			return;
		}

		$('.bx_filter_search_reset').trigger('click');
	})

	$(document).on('click', 'a.landings-list__name', function(e){
		if($(this).closest('.from_smartseo').length){
			return;
		}

		var _this = $(this);

		if(_this.closest('.no_ajax.landings_list_wrapper').length) {
			return true;
		}

		e.preventDefault();

		if(_this.attr('href'))
		{
			$.ajax({
				url:_this.attr('href'),
				type: "GET",
				data: {'ajax_get':'Y', 'ajax_get_filter':'Y'},
				success: function(html){
					// $('#right_block_ajax').html($(html).find('#right_block_ajax').html());
					// $('.top-content-block').html($(html).find('.top-content-block').html());

					var ajaxBreadCrumb = $('.ajax_breadcrumb .breadcrumbs', html);
					if(ajaxBreadCrumb.length){
						$('#navigation').html(ajaxBreadCrumb);
					}

					$('.right_block.catalog_page .container').html(html);

					$('.ajax_breadcrumb').remove();

					CheckTopMenuFullCatalogSubmenu();

					BX.onCustomEvent('onAjaxSuccessFilter');

					checkFilterLandgings()

					var eventdata = {action:'jsLoadBlock'};
					BX.onCustomEvent('onCompleteAction', [eventdata, this]);

					InitScrollBar();

					if(window.History.enabled || window.history.pushState != null)
						window.History.replaceState( null, document.title, decodeURIComponent(_this.attr('href')) );
					else
						location.href = _this.attr('href');
				}
			})
		}
	})
});
/* End */
;
; /* Start:"a:4:{s:4:"full";s:64:"/bitrix/templates/aspro_max/js/jquery.history.js?163553141121571";s:6:"source";s:48:"/bitrix/templates/aspro_max/js/jquery.history.js";s:3:"min";s:0:"";s:3:"map";s:0:"";}"*/
window.JSON||(window.JSON={}),function(){function f(a){return a<10?"0"+a:a}function quote(a){return escapable.lastIndex=0,escapable.test(a)?'"'+a.replace(escapable,function(a){var b=meta[a];return typeof b=="string"?b:"\\u"+("0000"+a.charCodeAt(0).toString(16)).slice(-4)})+'"':'"'+a+'"'}function str(a,b){var c,d,e,f,g=gap,h,i=b[a];i&&typeof i=="object"&&typeof i.toJSON=="function"&&(i=i.toJSON(a)),typeof rep=="function"&&(i=rep.call(b,a,i));switch(typeof i){case"string":return quote(i);case"number":return isFinite(i)?String(i):"null";case"boolean":case"null":return String(i);case"object":if(!i)return"null";gap+=indent,h=[];if(Object.prototype.toString.apply(i)==="[object Array]"){f=i.length;for(c=0;c<f;c+=1)h[c]=str(c,i)||"null";return e=h.length===0?"[]":gap?"[\n"+gap+h.join(",\n"+gap)+"\n"+g+"]":"["+h.join(",")+"]",gap=g,e}if(rep&&typeof rep=="object"){f=rep.length;for(c=0;c<f;c+=1)d=rep[c],typeof d=="string"&&(e=str(d,i),e&&h.push(quote(d)+(gap?": ":":")+e))}else for(d in i)Object.hasOwnProperty.call(i,d)&&(e=str(d,i),e&&h.push(quote(d)+(gap?": ":":")+e));return e=h.length===0?"{}":gap?"{\n"+gap+h.join(",\n"+gap)+"\n"+g+"}":"{"+h.join(",")+"}",gap=g,e}}"use strict",typeof Date.prototype.toJSON!="function"&&(Date.prototype.toJSON=function(a){return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+f(this.getUTCMonth()+1)+"-"+f(this.getUTCDate())+"T"+f(this.getUTCHours())+":"+f(this.getUTCMinutes())+":"+f(this.getUTCSeconds())+"Z":null},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(a){return this.valueOf()});var JSON=window.JSON,cx=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,escapable=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,gap,indent,meta={"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"},rep;typeof JSON.stringify!="function"&&(JSON.stringify=function(a,b,c){var d;gap="",indent="";if(typeof c=="number")for(d=0;d<c;d+=1)indent+=" ";else typeof c=="string"&&(indent=c);rep=b;if(!b||typeof b=="function"||typeof b=="object"&&typeof b.length=="number")return str("",{"":a});throw new Error("JSON.stringify")}),typeof JSON.parse!="function"&&(JSON.parse=function(text,reviver){function walk(a,b){var c,d,e=a[b];if(e&&typeof e=="object")for(c in e)Object.hasOwnProperty.call(e,c)&&(d=walk(e,c),d!==undefined?e[c]=d:delete e[c]);return reviver.call(a,b,e)}var j;text=String(text),cx.lastIndex=0,cx.test(text)&&(text=text.replace(cx,function(a){return"\\u"+("0000"+a.charCodeAt(0).toString(16)).slice(-4)}));if(/^[\],:{}\s]*$/.test(text.replace(/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{4})/g,"@").replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,"]").replace(/(?:^|:|,)(?:\s*\[)+/g,"")))return j=eval("("+text+")"),typeof reviver=="function"?walk({"":j},""):j;throw new SyntaxError("JSON.parse")})}(),function(a,b){"use strict";var c=a.History=a.History||{},d=a.jQuery;if(typeof c.Adapter!="undefined")throw new Error("History.js Adapter has already been loaded...");c.Adapter={bind:function(a,b,c){d(a).bind(b,c)},trigger:function(a,b,c){d(a).trigger(b,c)},extractEventData:function(a,c,d){var e=c&&c.originalEvent&&c.originalEvent[a]||d&&d[a]||b;return e},onDomLoad:function(a){d(a)}},typeof c.init!="undefined"&&c.init()}(window),function(a,b){"use strict";var c=a.document,d=a.setTimeout||d,e=a.clearTimeout||e,f=a.setInterval||f,g=a.History=a.History||{};if(typeof g.initHtml4!="undefined")throw new Error("History.js HTML4 Support has already been loaded...");g.initHtml4=function(){if(typeof g.initHtml4.initialized!="undefined")return!1;g.initHtml4.initialized=!0,g.enabled=!0,g.savedHashes=[],g.isLastHash=function(a){var b=g.getHashByIndex(),c;return c=a===b,c},g.saveHash=function(a){return g.isLastHash(a)?!1:(g.savedHashes.push(a),!0)},g.getHashByIndex=function(a){var b=null;return typeof a=="undefined"?b=g.savedHashes[g.savedHashes.length-1]:a<0?b=g.savedHashes[g.savedHashes.length+a]:b=g.savedHashes[a],b},g.discardedHashes={},g.discardedStates={},g.discardState=function(a,b,c){var d=g.getHashByState(a),e;return e={discardedState:a,backState:c,forwardState:b},g.discardedStates[d]=e,!0},g.discardHash=function(a,b,c){var d={discardedHash:a,backState:c,forwardState:b};return g.discardedHashes[a]=d,!0},g.discardedState=function(a){var b=g.getHashByState(a),c;return c=g.discardedStates[b]||!1,c},g.discardedHash=function(a){var b=g.discardedHashes[a]||!1;return b},g.recycleState=function(a){var b=g.getHashByState(a);return g.discardedState(a)&&delete g.discardedStates[b],!0},g.emulated.hashChange&&(g.hashChangeInit=function(){g.checkerFunction=null;var b="",d,e,h,i;return g.isInternetExplorer()?(d="historyjs-iframe",e=c.createElement("iframe"),e.setAttribute("id",d),e.style.display="none",c.body.appendChild(e),e.contentWindow.document.open(),e.contentWindow.document.close(),h="",i=!1,g.checkerFunction=function(){if(i)return!1;i=!0;var c=g.getHash()||"",d=g.unescapeHash(e.contentWindow.document.location.hash)||"";return c!==b?(b=c,d!==c&&(h=d=c,e.contentWindow.document.open(),e.contentWindow.document.close(),e.contentWindow.document.location.hash=g.escapeHash(c)),g.Adapter.trigger(a,"hashchange")):d!==h&&(h=d,g.setHash(d,!1)),i=!1,!0}):g.checkerFunction=function(){var c=g.getHash();return c!==b&&(b=c,g.Adapter.trigger(a,"hashchange")),!0},g.intervalList.push(f(g.checkerFunction,g.options.hashChangeInterval)),!0},g.Adapter.onDomLoad(g.hashChangeInit)),g.emulated.pushState&&(g.onHashChange=function(b){var d=b&&b.newURL||c.location.href,e=g.getHashByUrl(d),f=null,h=null,i=null,j;return g.isLastHash(e)?(g.busy(!1),!1):(g.doubleCheckComplete(),g.saveHash(e),e&&g.isTraditionalAnchor(e)?(g.Adapter.trigger(a,"anchorchange"),g.busy(!1),!1):(f=g.extractState(g.getFullUrl(e||c.location.href,!1),!0),g.isLastSavedState(f)?(g.busy(!1),!1):(h=g.getHashByState(f),j=g.discardedState(f),j?(g.getHashByIndex(-2)===g.getHashByState(j.forwardState)?g.back(!1):g.forward(!1),!1):(g.pushState(f.data,f.title,f.url,!1),!0))))},g.Adapter.bind(a,"hashchange",g.onHashChange),g.pushState=function(b,d,e,f){if(g.getHashByUrl(e))throw new Error("History.js does not support states with fragement-identifiers (hashes/anchors).");if(f!==!1&&g.busy())return g.pushQueue({scope:g,callback:g.pushState,args:arguments,queue:f}),!1;g.busy(!0);var h=g.createStateObject(b,d,e),i=g.getHashByState(h),j=g.getState(!1),k=g.getHashByState(j),l=g.getHash();return g.storeState(h),g.expectedStateId=h.id,g.recycleState(h),g.setTitle(h),i===k?(g.busy(!1),!1):i!==l&&i!==g.getShortUrl(c.location.href)?(g.setHash(i,!1),!1):(g.saveState(h),g.Adapter.trigger(a,"statechange"),g.busy(!1),!0)},g.replaceState=function(a,b,c,d){if(g.getHashByUrl(c))throw new Error("History.js does not support states with fragement-identifiers (hashes/anchors).");if(d!==!1&&g.busy())return g.pushQueue({scope:g,callback:g.replaceState,args:arguments,queue:d}),!1;g.busy(!0);var e=g.createStateObject(a,b,c),f=g.getState(!1),h=g.getStateByIndex(-2);return g.discardState(f,e,h),g.pushState(e.data,e.title,e.url,!1),!0}),g.emulated.pushState&&g.getHash()&&!g.emulated.hashChange&&g.Adapter.onDomLoad(function(){g.Adapter.trigger(a,"hashchange")})},typeof g.init!="undefined"&&g.init()}(window),function(a,b){"use strict";var c=a.console||b,d=a.document,e=a.navigator,f=a.sessionStorage||!1,g=a.setTimeout,h=a.clearTimeout,i=a.setInterval,j=a.clearInterval,k=a.JSON,l=a.alert,m=a.History=a.History||{},n=a.history;k.stringify=k.stringify||k.encode,k.parse=k.parse||k.decode;if(typeof m.init!="undefined")throw new Error("History.js Core has already been loaded...");m.init=function(){return typeof m.Adapter=="undefined"?!1:(typeof m.initCore!="undefined"&&m.initCore(),typeof m.initHtml4!="undefined"&&m.initHtml4(),!0)},m.initCore=function(){if(typeof m.initCore.initialized!="undefined")return!1;m.initCore.initialized=!0,m.options=m.options||{},m.options.hashChangeInterval=m.options.hashChangeInterval||100,m.options.safariPollInterval=m.options.safariPollInterval||500,m.options.doubleCheckInterval=m.options.doubleCheckInterval||500,m.options.storeInterval=m.options.storeInterval||1e3,m.options.busyDelay=m.options.busyDelay||250,m.options.debug=m.options.debug||!1,m.options.initialTitle=m.options.initialTitle||d.title,m.intervalList=[],m.clearAllIntervals=function(){var a,b=m.intervalList;if(typeof b!="undefined"&&b!==null){for(a=0;a<b.length;a++)j(b[a]);m.intervalList=null}},m.debug=function(){(m.options.debug||!1)&&m.log.apply(m,arguments)},m.log=function(){var a=typeof c!="undefined"&&typeof c.log!="undefined"&&typeof c.log.apply!="undefined",b=d.getElementById("log"),e,f,g,h,i;a?(h=Array.prototype.slice.call(arguments),e=h.shift(),typeof c.debug!="undefined"?c.debug.apply(c,[e,h]):c.log.apply(c,[e,h])):e="\n"+arguments[0]+"\n";for(f=1,g=arguments.length;f<g;++f){i=arguments[f];if(typeof i=="object"&&typeof k!="undefined")try{i=k.stringify(i)}catch(j){}e+="\n"+i+"\n"}return b?(b.value+=e+"\n-----\n",b.scrollTop=b.scrollHeight-b.clientHeight):a||l(e),!0},m.getInternetExplorerMajorVersion=function(){var a=m.getInternetExplorerMajorVersion.cached=typeof m.getInternetExplorerMajorVersion.cached!="undefined"?m.getInternetExplorerMajorVersion.cached:function(){var a=3,b=d.createElement("div"),c=b.getElementsByTagName("i");while((b.innerHTML="<!--[if gt IE "+ ++a+"]><i></i><![endif]-->")&&c[0]);return a>4?a:!1}();return a},m.isInternetExplorer=function(){var a=m.isInternetExplorer.cached=typeof m.isInternetExplorer.cached!="undefined"?m.isInternetExplorer.cached:Boolean(m.getInternetExplorerMajorVersion());return a},m.emulated={pushState:!Boolean(a.history&&a.history.pushState&&a.history.replaceState&&!/ Mobile\/([1-7][a-z]|(8([abcde]|f(1[0-8]))))/i.test(e.userAgent)&&!/AppleWebKit\/5([0-2]|3[0-2])/i.test(e.userAgent)),hashChange:Boolean(!("onhashchange"in a||"onhashchange"in d)||m.isInternetExplorer()&&m.getInternetExplorerMajorVersion()<8)},m.enabled=!m.emulated.pushState,m.bugs={setHash:Boolean(!m.emulated.pushState&&e.vendor==="Apple Computer, Inc."&&/AppleWebKit\/5([0-2]|3[0-3])/.test(e.userAgent)),safariPoll:Boolean(!m.emulated.pushState&&e.vendor==="Apple Computer, Inc."&&/AppleWebKit\/5([0-2]|3[0-3])/.test(e.userAgent)),ieDoubleCheck:Boolean(m.isInternetExplorer()&&m.getInternetExplorerMajorVersion()<8),hashEscape:Boolean(m.isInternetExplorer()&&m.getInternetExplorerMajorVersion()<7)},m.isEmptyObject=function(a){for(var b in a)return!1;return!0},m.cloneObject=function(a){var b,c;return a?(b=k.stringify(a),c=k.parse(b)):c={},c},m.getRootUrl=function(){var a=d.location.protocol+"//"+(d.location.hostname||d.location.host);if(d.location.port||!1)a+=":"+d.location.port;return a+="/",a},m.getBaseHref=function(){var a=d.getElementsByTagName("base"),b=null,c="";return a.length===1&&(b=a[0],c=b.href.replace(/[^\/]+$/,"")),c=c.replace(/\/+$/,""),c&&(c+="/"),c},m.getBaseUrl=function(){var a=m.getBaseHref()||m.getBasePageUrl()||m.getRootUrl();return a},m.getPageUrl=function(){var a=m.getState(!1,!1),b=(a||{}).url||d.location.href,c;return c=b.replace(/\/+$/,"").replace(/[^\/]+$/,function(a,b,c){return/\./.test(a)?a:a+"/"}),c},m.getBasePageUrl=function(){var a=d.location.href.replace(/[#\?].*/,"").replace(/[^\/]+$/,function(a,b,c){return/[^\/]$/.test(a)?"":a}).replace(/\/+$/,"")+"/";return a},m.getFullUrl=function(a,b){var c=a,d=a.substring(0,1);return b=typeof b=="undefined"?!0:b,/[a-z]+\:\/\//.test(a)||(d==="/"?c=m.getRootUrl()+a.replace(/^\/+/,""):d==="#"?c=m.getPageUrl().replace(/#.*/,"")+a:d==="?"?c=m.getPageUrl().replace(/[\?#].*/,"")+a:b?c=m.getBaseUrl()+a.replace(/^(\.\/)+/,""):c=m.getBasePageUrl()+a.replace(/^(\.\/)+/,"")),c.replace(/\#$/,"")},m.getShortUrl=function(a){var b=a,c=m.getBaseUrl(),d=m.getRootUrl();return m.emulated.pushState&&(b=b.replace(c,"")),b=b.replace(d,"/"),m.isTraditionalAnchor(b)&&(b="./"+b),b=b.replace(/^(\.\/)+/g,"./").replace(/\#$/,""),b},m.store={},m.idToState=m.idToState||{},m.stateToId=m.stateToId||{},m.urlToId=m.urlToId||{},m.storedStates=m.storedStates||[],m.savedStates=m.savedStates||[],m.normalizeStore=function(){m.store.idToState=m.store.idToState||{},m.store.urlToId=m.store.urlToId||{},m.store.stateToId=m.store.stateToId||{}},m.getState=function(a,b){typeof a=="undefined"&&(a=!0),typeof b=="undefined"&&(b=!0);var c=m.getLastSavedState();return!c&&b&&(c=m.createStateObject()),a&&(c=m.cloneObject(c),c.url=c.cleanUrl||c.url),c},m.getIdByState=function(a){var b=m.extractId(a.url),c;if(!b){c=m.getStateString(a);if(typeof m.stateToId[c]!="undefined")b=m.stateToId[c];else if(typeof m.store.stateToId[c]!="undefined")b=m.store.stateToId[c];else{for(;;){b=(new Date).getTime()+String(Math.random()).replace(/\D/g,"");if(typeof m.idToState[b]=="undefined"&&typeof m.store.idToState[b]=="undefined")break}m.stateToId[c]=b,m.idToState[b]=a}}return b},m.normalizeState=function(a){var b,c;if(!a||typeof a!="object")a={};if(typeof a.normalized!="undefined")return a;if(!a.data||typeof a.data!="object")a.data={};b={},b.normalized=!0,b.title=a.title||"",b.url=m.getFullUrl(m.unescapeString(a.url||d.location.href)),b.hash=m.getShortUrl(b.url),b.data=m.cloneObject(a.data),b.id=m.getIdByState(b),b.cleanUrl=b.url.replace(/\??\&_suid.*/,""),b.url=b.cleanUrl,c=!m.isEmptyObject(b.data);if(b.title||c)b.hash=m.getShortUrl(b.url).replace(/\??\&_suid.*/,""),/\?/.test(b.hash)||(b.hash+="?"),b.hash+="&_suid="+b.id;return b.hashedUrl=m.getFullUrl(b.hash),(m.emulated.pushState||m.bugs.safariPoll)&&m.hasUrlDuplicate(b)&&(b.url=b.hashedUrl),b},m.createStateObject=function(a,b,c){var d={data:a,title:b,url:c};return d=m.normalizeState(d),d},m.getStateById=function(a){a=String(a);var c=m.idToState[a]||m.store.idToState[a]||b;return c},m.getStateString=function(a){var b,c,d;return b=m.normalizeState(a),c={data:b.data,title:a.title,url:a.url},d=k.stringify(c),d},m.getStateId=function(a){var b,c;return b=m.normalizeState(a),c=b.id,c},m.getHashByState=function(a){var b,c;return b=m.normalizeState(a),c=b.hash,c},m.extractId=function(a){var b,c,d;return c=/(.*)\&_suid=([0-9]+)$/.exec(a),d=c?c[1]||a:a,b=c?String(c[2]||""):"",b||!1},m.isTraditionalAnchor=function(a){var b=!/[\/\?\.]/.test(a);return b},m.extractState=function(a,b){var c=null,d,e;return b=b||!1,d=m.extractId(a),d&&(c=m.getStateById(d)),c||(e=m.getFullUrl(a),d=m.getIdByUrl(e)||!1,d&&(c=m.getStateById(d)),!c&&b&&!m.isTraditionalAnchor(a)&&(c=m.createStateObject(null,null,e))),c},m.getIdByUrl=function(a){var c=m.urlToId[a]||m.store.urlToId[a]||b;return c},m.getLastSavedState=function(){return m.savedStates[m.savedStates.length-1]||b},m.getLastStoredState=function(){return m.storedStates[m.storedStates.length-1]||b},m.hasUrlDuplicate=function(a){var b=!1,c;return c=m.extractState(a.url),b=c&&c.id!==a.id,b},m.storeState=function(a){return m.urlToId[a.url]=a.id,m.storedStates.push(m.cloneObject(a)),a},m.isLastSavedState=function(a){var b=!1,c,d,e;return m.savedStates.length&&(c=a.id,d=m.getLastSavedState(),e=d.id,b=c===e),b},m.saveState=function(a){return m.isLastSavedState(a)?!1:(m.savedStates.push(m.cloneObject(a)),!0)},m.getStateByIndex=function(a){var b=null;return typeof a=="undefined"?b=m.savedStates[m.savedStates.length-1]:a<0?b=m.savedStates[m.savedStates.length+a]:b=m.savedStates[a],b},m.getHash=function(){var a=m.unescapeHash(d.location.hash);return a},m.unescapeString=function(b){var c=b,d;for(;;){d=a.unescape(c);if(d===c)break;c=d}return c},m.unescapeHash=function(a){var b=m.normalizeHash(a);return b=m.unescapeString(b),b},m.normalizeHash=function(a){var b=a.replace(/[^#]*#/,"").replace(/#.*/,"");return b},m.setHash=function(a,b){var c,e,f;return b!==!1&&m.busy()?(m.pushQueue({scope:m,callback:m.setHash,args:arguments,queue:b}),!1):(c=m.escapeHash(a),m.busy(!0),e=m.extractState(a,!0),e&&!m.emulated.pushState?m.pushState(e.data,e.title,e.url,!1):d.location.hash!==c&&(m.bugs.setHash?(f=m.getPageUrl(),m.pushState(null,null,f+"#"+c,!1)):d.location.hash=c),m)},m.escapeHash=function(b){var c=m.normalizeHash(b);return c=a.escape(c),m.bugs.hashEscape||(c=c.replace(/\%21/g,"!").replace(/\%26/g,"&").replace(/\%3D/g,"=").replace(/\%3F/g,"?")),c},m.getHashByUrl=function(a){var b=String(a).replace(/([^#]*)#?([^#]*)#?(.*)/,"$2");return b=m.unescapeHash(b),b},m.setTitle=function(a){var b=a.title,c;b||(c=m.getStateByIndex(0),c&&c.url===a.url&&(b=c.title||m.options.initialTitle));try{d.getElementsByTagName("title")[0].innerHTML=b.replace("<","&lt;").replace(">","&gt;").replace(" & "," &amp; ")}catch(e){}return d.title=b,m},m.queues=[],m.busy=function(a){typeof a!="undefined"?m.busy.flag=a:typeof m.busy.flag=="undefined"&&(m.busy.flag=!1);if(!m.busy.flag){h(m.busy.timeout);var b=function(){var a,c,d;if(m.busy.flag)return;for(a=m.queues.length-1;a>=0;--a){c=m.queues[a];if(c.length===0)continue;d=c.shift(),m.fireQueueItem(d),m.busy.timeout=g(b,m.options.busyDelay)}};m.busy.timeout=g(b,m.options.busyDelay)}return m.busy.flag},m.busy.flag=!1,m.fireQueueItem=function(a){return a.callback.apply(a.scope||m,a.args||[])},m.pushQueue=function(a){return m.queues[a.queue||0]=m.queues[a.queue||0]||[],m.queues[a.queue||0].push(a),m},m.queue=function(a,b){return typeof a=="function"&&(a={callback:a}),typeof b!="undefined"&&(a.queue=b),m.busy()?m.pushQueue(a):m.fireQueueItem(a),m},m.clearQueue=function(){return m.busy.flag=!1,m.queues=[],m},m.stateChanged=!1,m.doubleChecker=!1,m.doubleCheckComplete=function(){return m.stateChanged=!0,m.doubleCheckClear(),m},m.doubleCheckClear=function(){return m.doubleChecker&&(h(m.doubleChecker),m.doubleChecker=!1),m},m.doubleCheck=function(a){return m.stateChanged=!1,m.doubleCheckClear(),m.bugs.ieDoubleCheck&&(m.doubleChecker=g(function(){return m.doubleCheckClear(),m.stateChanged||a(),!0},m.options.doubleCheckInterval)),m},m.safariStatePoll=function(){var b=m.extractState(d.location.href),c;if(!m.isLastSavedState(b))c=b;else return;return c||(c=m.createStateObject()),m.Adapter.trigger(a,"popstate"),m},m.back=function(a){return a!==!1&&m.busy()?(m.pushQueue({scope:m,callback:m.back,args:arguments,queue:a}),!1):(m.busy(!0),m.doubleCheck(function(){m.back(!1)}),n.go(-1),!0)},m.forward=function(a){return a!==!1&&m.busy()?(m.pushQueue({scope:m,callback:m.forward,args:arguments,queue:a}),!1):(m.busy(!0),m.doubleCheck(function(){m.forward(!1)}),n.go(1),!0)},m.go=function(a,b){var c;if(a>0)for(c=1;c<=a;++c)m.forward(b);else{if(!(a<0))throw new Error("History.go: History.go requires a positive or negative integer passed.");for(c=-1;c>=a;--c)m.back(b)}return m};if(m.emulated.pushState){var o=function(){};m.pushState=m.pushState||o,m.replaceState=m.replaceState||o}else m.onPopState=function(b,c){var e=!1,f=!1,g,h;return m.doubleCheckComplete(),g=m.getHash(),g?(h=m.extractState(g||d.location.href,!0),h?m.replaceState(h.data,h.title,h.url,!1):(m.Adapter.trigger(a,"anchorchange"),m.busy(!1)),m.expectedStateId=!1,!1):(e=m.Adapter.extractEventData("state",b,c)||!1,e?f=m.getStateById(e):m.expectedStateId?f=m.getStateById(m.expectedStateId):f=m.extractState(d.location.href),f||(f=m.createStateObject(null,null,d.location.href)),m.expectedStateId=!1,m.isLastSavedState(f)?(m.busy(!1),!1):(m.storeState(f),m.saveState(f),m.setTitle(f),m.Adapter.trigger(a,"statechange"),m.busy(!1),!0))},m.Adapter.bind(a,"popstate",m.onPopState),m.pushState=function(b,c,d,e){if(m.getHashByUrl(d)&&m.emulated.pushState)throw new Error("History.js does not support states with fragement-identifiers (hashes/anchors).");if(e!==!1&&m.busy())return m.pushQueue({scope:m,callback:m.pushState,args:arguments,queue:e}),!1;m.busy(!0);var f=m.createStateObject(b,c,d);return m.isLastSavedState(f)?m.busy(!1):(m.storeState(f),m.expectedStateId=f.id,n.pushState(f.id,f.title,f.url),m.Adapter.trigger(a,"popstate")),!0},m.replaceState=function(b,c,d,e){if(m.getHashByUrl(d)&&m.emulated.pushState)throw new Error("History.js does not support states with fragement-identifiers (hashes/anchors).");if(e!==!1&&m.busy())return m.pushQueue({scope:m,callback:m.replaceState,args:arguments,queue:e}),!1;m.busy(!0);var f=m.createStateObject(b,c,d);return m.isLastSavedState(f)?m.busy(!1):(m.storeState(f),m.expectedStateId=f.id,n.replaceState(f.id,f.title,f.url),m.Adapter.trigger(a,"popstate")),!0};if(f){try{m.store=k.parse(f.getItem("History.store"))||{}}catch(p){m.store={}}m.normalizeStore()}else m.store={},m.normalizeStore();m.Adapter.bind(a,"beforeunload",m.clearAllIntervals),m.Adapter.bind(a,"unload",m.clearAllIntervals),m.saveState(m.storeState(m.extractState(d.location.href,!0))),f&&(m.onUnload=function(){var a,b;try{a=k.parse(f.getItem("History.store"))||{}}catch(c){a={}}a.idToState=a.idToState||{},a.urlToId=a.urlToId||{},a.stateToId=a.stateToId||{};for(b in m.idToState){if(!m.idToState.hasOwnProperty(b))continue;a.idToState[b]=m.idToState[b]}for(b in m.urlToId){if(!m.urlToId.hasOwnProperty(b))continue;a.urlToId[b]=m.urlToId[b]}for(b in m.stateToId){if(!m.stateToId.hasOwnProperty(b))continue;a.stateToId[b]=m.stateToId[b]}m.store=a,m.normalizeStore(),f.setItem("History.store",k.stringify(a))},m.intervalList.push(i(m.onUnload,m.options.storeInterval)),m.Adapter.bind(a,"beforeunload",m.onUnload),m.Adapter.bind(a,"unload",m.onUnload));if(!m.emulated.pushState){m.bugs.safariPoll&&m.intervalList.push(i(m.safariStatePoll,m.options.safariPollInterval));if(e.vendor==="Apple Computer, Inc."||(e.appCodeName||"")==="Mozilla")m.Adapter.bind(a,"hashchange",function(){m.Adapter.trigger(a,"popstate")}),m.getHash()&&m.Adapter.onDomLoad(function(){m.Adapter.trigger(a,"hashchange")})}},m.init()}(window)
/* End */
;
; /* Start:"a:4:{s:4:"full";s:93:"/bitrix/templates/aspro_max/components/bitrix/menu/left_front_catalog/script.js?1635531411583";s:6:"source";s:79:"/bitrix/templates/aspro_max/components/bitrix/menu/left_front_catalog/script.js";s:3:"min";s:0:"";s:3:"map";s:0:"";}"*/
$(document).ready(function(){
	CheckTopMenuFullCatalogSubmenu();

	$(document).on('mouseenter', '.menu_top_block .has-child.v_hover', function () {
		var _this = $(this),
			menu = _this.find('> .dropdown');

		menu.velocity('stop');

		if(menu.css('opacity') != 0)
		{
			menu.css('opacity' , '1');
		}
		else
		{
			menu.velocity('transition.fadeIn', {
				duration: 300,
				delay: 400
			});
		}

		_this.one('mouseleave', function () {

			menu.velocity('stop').velocity('transition.fadeOut', {
				duration: 150,
				delay: 300
			});
		});
	});
})
/* End */
;; /* /bitrix/templates/aspro_max/components/bitrix/catalog/main/script.js?165701158620084*/
; /* /bitrix/components/aspro/smartseo.tags.max/templates/.default/script.js?16570115783114*/
; /* /bitrix/templates/aspro_max/components/bitrix/news.list/landings_list/script.js?16355314112516*/
; /* /bitrix/templates/aspro_max/js/jquery.history.js?163553141121571*/
; /* /bitrix/templates/aspro_max/components/bitrix/menu/left_front_catalog/script.js?1635531411583*/
