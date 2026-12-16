// Mob. viewport
const initAdaptiveViewport = () => {
	const viewportMeta = document.querySelector('meta[name="viewport"]')
	if (!viewportMeta) return

	const mqDeviceNarrow = window.matchMedia('(max-device-width: 374px)')

	const apply = () => {
		mqDeviceNarrow.matches
			? viewportMeta.setAttribute('content', 'width=375, user-scalable=no')
			: viewportMeta.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1')
	}

	apply()

	mqDeviceNarrow.addEventListener('change', apply)
}


const is_touch_device = () => window.matchMedia('(hover: none)').matches


// Loading a script once (repeated calls return the same Promise)
const loadedScripts = {}

const loadScript = src => loadedScripts[src] ??= new Promise((resolve, reject) => {
	const script = document.createElement('script')

	script.src = src
	script.onload = resolve
	script.onerror = () => {
		script.remove()
		delete loadedScripts[src]
		reject(new Error('Не удалось загрузить скрипт: ' + src))
	}

	document.head.append(script)
})


// Animations (analog of jQuery slideDown/slideUp)
// A new call interrupts the current animation and continues from the current state.
// Each function returns a Promise: true - finished, false - interrupted
const runningAnimations = new WeakMap()

const BOX_ZERO = {
	height: '0px',
	paddingTop: '0px',
	paddingBottom: '0px',
	marginTop: '0px',
	marginBottom: '0px'
}


const isHidden = el => getComputedStyle(el).display === 'none'


const showElement = el => {
	el.style.display = ''

	if (isHidden(el)) el.style.display = 'block'
}


const getBoxState = el => {
	const style = getComputedStyle(el)

	return {
		height: el.offsetHeight + 'px',
		paddingTop: style.paddingTop,
		paddingBottom: style.paddingBottom,
		marginTop: style.marginTop,
		marginBottom: style.marginBottom
	}
}


const stopAnimation = el => {
	runningAnimations.get(el)?.cancel()
	runningAnimations.delete(el)
}


const runAnimation = (el, keyframes, duration, show) => {
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) duration = 0

	const animation = el.animate(keyframes, { duration, easing: 'ease' })

	runningAnimations.set(el, animation)

	return animation.finished.then(() => {
		runningAnimations.delete(el)

		if (!show) el.style.display = 'none'

		return true
	}, () => false)
}


const slideDown = (el, duration = 300) => {
	const hidden = isHidden(el),
		from = hidden ? BOX_ZERO : getBoxState(el)

	stopAnimation(el)

	if (hidden) showElement(el)

	const to = getBoxState(el)

	return runAnimation(el, [
		{ ...from, overflow: 'hidden', boxSizing: 'border-box' },
		{ ...to, overflow: 'hidden', boxSizing: 'border-box' }
	], duration, true)
}


const slideUp = (el, duration = 300) => {
	if (isHidden(el)) return Promise.resolve(true)

	const from = getBoxState(el)

	stopAnimation(el)

	// Keep the element visible during the animation, even if CSS hides it by a class
	el.style.display = getComputedStyle(el).display

	return runAnimation(el, [
		{ ...from, overflow: 'hidden', boxSizing: 'border-box' },
		{ ...BOX_ZERO, overflow: 'hidden', boxSizing: 'border-box' }
	], duration, false)
}


// Accordion: opens/closes one item
const toggleAccordionItem = (item, open, duration = 300) => {
	const data = item.querySelector(':scope > .hidden')

	// The animation starts before the class changes: slideUp keeps the element visible until the end
	open
		? slideDown(data, duration)
		: slideUp(data, duration)

	item.classList.toggle('active', open)
}
