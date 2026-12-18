// blog
(function() {
	'use strict'


	if (!window.AppSliders) {
		console.warn('[AppSliders] Core script not found. Slider "blog" cannot be initialized.')
		return
	}

	const { qs, qsa, getCssVar, commonSlideClasses, createOrUpdateSwiper, registerInit } = window.AppSliders


	// The slide width is set in CSS
	const initBlog = () => {
		qsa('.blog .swiper').forEach(el => {
			createOrUpdateSwiper(el, {
				...commonSlideClasses,
				loop: false,
				speed: 500,
				a11y: swiperA11y,
				spaceBetween: getCssVar(el, '--spaceBetween'),
				slidesPerView: 'auto',
				pagination: {
					el: qs('.swiper-pagination', el.parentElement),
					bulletActiveClass: 'active',
					clickable: true
				}
			})
		})
	}


	registerInit(initBlog)
})()
