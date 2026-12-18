// before_after
(function() {
	'use strict'


	if (!window.AppSliders) {
		console.warn('[AppSliders] Core script not found. Slider "before_after" cannot be initialized.')
		return
	}

	const { qs, qsa, getCssVar, commonSlideClasses, createOrUpdateSwiper, registerInit } = window.AppSliders


	// The slide width is set in CSS
	const initBeforeAfter = () => {
		qsa('.before_after .swiper').forEach(el => {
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


	registerInit(initBeforeAfter)
})()


// Image comparison
document.addEventListener('DOMContentLoaded', () => {
	document.querySelectorAll('.before_after .compare').forEach(el => {
		const range = el.querySelector('.range'),
			update = () => el.style.setProperty('--position', range.value + '%')

		update()

		range.addEventListener('input', update)
	})
})
