document.addEventListener('DOMContentLoaded', () => {
	// Spoiler: the collapsed text stays partly visible, its height is set in CSS
	document.querySelectorAll('.seo_text .spoiler_btn').forEach(btn => {
		const text = btn.previousElementSibling

		btn.addEventListener('click', () => {
			const from = text.offsetHeight

			text.getAnimations().forEach(animation => animation.cancel())

			btn.classList.toggle('active')
			text.classList.toggle('active')

			text.animate([
				{ height: from + 'px' },
				{ height: text.offsetHeight + 'px' }
			], {
				duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 300,
				easing: 'ease'
			})
		})
	})
})
