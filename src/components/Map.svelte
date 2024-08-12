<script>
	import { onMount } from 'svelte';
	import Toolbar from './Toolbar.svelte';
	let map;
	let L;

	async function importLeaflet() {
		L = await import('leaflet');
	}

	onMount(async () => {
		await importLeaflet();
		requestAnimationFrame(() => {
			// initialize the map
			const mapContainer = document.getElementById('map');
			if (mapContainer) {
				map = L.map(mapContainer).setView([51.3397, 12.3731], 14.5);
				L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
					attribution: `&copy;<a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>,
									&copy;<a href="https://carto.com/attributions" target="_blank">CARTO</a>`,
					subdomains: 'abcd',
					maxZoom: 40
				}).addTo(map);

				// Add toolbar to the map canvas
				let toolbar = L.control({ position: 'topright' });
				let toolbarComponent;
				toolbar.onAdd = (map) => {
					let div = L.DomUtil.create('div');
					toolbarComponent = new Toolbar({
						target: div,
						props: {}
					});
					toolbarComponent.$on('togglePopup', (event) => {
						toolbarComponent.togglePopup();
					});
					return div;
				};
				toolbar.addTo(map);
			} else {
				console.error('Map container not found');
			}
		});
	});

	function resizeMap() {
		if (map) {
			map.invalidateSize();
		}
	}
</script>

<svelte:window on:resize={resizeMap} />

<!-- <div id="map" style="width: 1680px; height: 900px"/> -->
<div id="map" style="width: 100%; height: 100%; z-index:-5"/>

<link
	rel="stylesheet"
	href="https://unpkg.com/leaflet@1.6.0/dist/leaflet.css"
	integrity="sha512-xwE/Az9zrjBIphAcBb3F6JVqxf46+CDLwfLMHloNu6KEQCAWi6HcDUbeOfBIptF7tcCzusKFjFw2yuvEpDL9wQ=="
	crossorigin=""
/>

<style>
	
	#map :global(.marker-text) {
		text-align: center;
		font-weight: 600;
		background-color: #444;
		color: #eee;
		border-radius: 0.5rem;
	}

	#map :global(.map-marker) {
		width: 30px;
		transform: translateX(-50%) translateY(-25%);
	}
</style>
