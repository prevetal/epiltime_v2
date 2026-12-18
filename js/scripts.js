// Mob. viewport
initAdaptiveViewport()


// Swiper accessibility messages
const swiperA11y = {
	prevSlideMessage: 'Предыдущий слайд',
	nextSlideMessage: 'Следующий слайд',
	firstSlideMessage: 'Это первый слайд',
	lastSlideMessage: 'Это последний слайд',
	paginationBulletMessage: 'Перейти к слайду {{index}}'
}


document.addEventListener('DOMContentLoaded', function() {
	// Fancybox
	Fancybox.bind('[data-fancybox]', {
		l10n: Fancybox.l10n.ru_RU
	})


	// Dialog
	document.addEventListener('click', e => {
		const openBtn = e.target.closest('[data-open-modal]')

		if (openBtn) {
			e.preventDefault()

			setScrollWidth()

			document.getElementById(openBtn.dataset.openModal)?.showModal()
		}


		const closeBtn = e.target.closest('[data-close-modal]')

		if (closeBtn) {
			closeBtn.closest('dialog')?.close()
		}


		// Click outside the modal content
		const modal = e.target.closest('.modal')

		if (modal && !e.target.closest('.inner')) {
			modal.close()
		}
	})


	// Mob. menu
	document.querySelector('.mob_menu_btn').addEventListener('click', e => {
		toggleMobMenu(!e.currentTarget.classList.contains('active'))
	})


	// Closing after a link or the booking button is chosen
	document.querySelector('.mob_menu').addEventListener('click', e => {
		if (e.target.closest('a, button')) toggleMobMenu(false)
	})


	document.addEventListener('keydown', e => {
		if (e.key === 'Escape') toggleMobMenu(false)
	})


	// The menu is hidden on desktop, its scroll lock must not stay there
	window.matchMedia('(max-width: 1023px)').addEventListener('change', e => {
		if (!e.matches) toggleMobMenu(false)
	})


	// Tabs
	document.addEventListener('click', e => {
		const btn = e.target.closest('.tabs .btn')

		if (btn && !btn.classList.contains('active')) openTab(btn)
	})


	// Accordion
	document.addEventListener('click', e => {
		const head = e.target.closest('.accordion_item > .top')

		if (!head) return

		const item = head.parentElement,
			isOpen = item.classList.contains('active')

		if (!isOpen) {
			item.closest('.accordion').querySelectorAll(':scope > .accordion_item.active').forEach(el => toggleAccordionItem(el, false))
		}

		toggleAccordionItem(item, !isOpen)
	})
})
