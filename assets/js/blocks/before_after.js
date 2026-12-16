document.addEventListener('DOMContentLoaded', () => {
	document.querySelectorAll('.before_after .compare').forEach(el => {
		const range = el.querySelector('.range'),
			update = () => el.style.setProperty('--position', range.value + '%')

		update()

		range.addEventListener('input', update)
	})
})
