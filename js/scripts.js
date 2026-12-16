// Mob. viewport
initAdaptiveViewport()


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

			// Scrollbar width: keeps the page in place while its scrollbar is hidden
			document.documentElement.style.setProperty('--scroll_width', window.innerWidth - document.documentElement.clientWidth + 'px')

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
