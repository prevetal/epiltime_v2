document.addEventListener('DOMContentLoaded', () => {
	// Yandex map. The API (~1 MB) is loaded only when the map approaches the screen.
	// For production add the key: &apikey=YOUR_KEY (https://developer.tech.yandex.ru)
	const mapEl = document.getElementById('map')

	if (!mapEl) return

	const initMap = () => {
		const coords = mapEl.dataset.coords.split(',').map(Number),
			info = mapEl.parentElement.querySelector('.info'),
			zoom = 17

		const map = new ymaps.Map(mapEl, {
			center: coords,
			zoom,
			controls: []
		}, {
			suppressMapOpenBlock: true
		})

		// The marker is centered in the part of the map not covered by the card (on narrow screens the card is above the map)
		if (getComputedStyle(mapEl).position === 'absolute') {
			map.margin.addArea({
				top: 0,
				left: 0,
				width: info.offsetLeft + info.offsetWidth,
				height: '100%'
			})

			map.setCenter(coords, zoom, { useMapMargin: true })
		}

		// Custom marker
		const MarkerLayout = ymaps.templateLayoutFactory.createClass(`
			<div class="map_marker">
				<img src="images/ic_how_to_get_marker.svg" alt="" class="icon">

				<div class="text">
					<div class="title">{{ properties.title }}</div>

					<div class="desc">{{ properties.desc }}</div>
				</div>
			</div>
		`)

		map.geoObjects.add(new ymaps.Placemark(coords, {
			title: mapEl.dataset.title,
			desc: mapEl.dataset.desc
		}, {
			iconLayout: MarkerLayout
		}))

		map.controls.add('zoomControl', {
			size: 'small',
			position: {
				right: '20px',
				top: '20px'
			}
		})

		// The map does not intercept page scrolling: wheel - on all devices, finger drag - on touch screens
		map.behaviors.disable('scrollZoom')

		if (is_touch_device()) map.behaviors.disable('drag')
	}


	let loading = false,
		initialized = false

	const retryButton = document.createElement('button')
	retryButton.type = 'button'
	retryButton.className = 'retry_btn'
	retryButton.textContent = 'Не удалось загрузить карту. Повторить'

	const loadMap = () => {
		if (loading || initialized) return

		loading = true
		retryButton.remove()

		loadScript('https://api-maps.yandex.ru/2.1/?lang=ru_RU')
			.then(() => ymaps.ready())
			.then(() => {
				initMap()
				initialized = true
				observer.disconnect()
			})
			.catch(() => mapEl.append(retryButton))
			.finally(() => { loading = false })
	}

	retryButton.addEventListener('click', loadMap)

	const observer = new IntersectionObserver(entries => {
		if (entries[0].isIntersecting) loadMap()
	}, { rootMargin: '300px 0px' })

	observer.observe(mapEl)
})
