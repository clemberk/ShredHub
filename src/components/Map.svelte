<script lang="ts">

	import type { FormData } from '../types/FormData';
	import Logo from '../assets/shredhub_logo.png';
	import { onMount } from 'svelte';
	import Toolbar from './Toolbar.svelte';
	

	let map : L.Map;
	let L: any;
	let markers: L.Marker[] = [];
	let tempMarker: L.Marker | null = null;
	let formData: FormData | null = null;

	async function importLeaflet() {
		L = await import('leaflet');
	}

	function setTempMarker(latlng: L.LatLng) {
		if (tempMarker) {
			map.removeLayer(tempMarker);
		}
		tempMarker = L.marker(latlng, { draggable: true }).addTo(map).bindPopup(getApplyMarkerButtonDiv()).openPopup();

	}

	function setTempMarkerOnClick() {
		if (map && formData) {
			map.on('click', function(e) {
				setTempMarker(e.latlng);
			});
		}
	}

	function getApplyMarkerButtonDiv() {
		const div = document.createElement("div");
    	const button = document.createElement("button");
    	button.innerHTML = "Apply Marker";

		button.onclick = function() {
			const newMarker = L.marker(tempMarker?.getLatLng()).addTo(map).bindPopup(
				`
				<strong>${formData?.title}</strong><br>
				${formData?.description}<br>
				<img src="" alt="Bild-Platzhalter" style="width: 100px; height: auto;">
				`
			)

				markers.push(newMarker);
				if (tempMarker) map.removeLayer(tempMarker);
				tempMarker = null;
				formData = null;
				map.off('click');
			}

    	div.appendChild(button);

		return div;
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
				toolbar.onAdd = () => {
					let div = L.DomUtil.create('div');
					toolbarComponent = new Toolbar({
						target: div,
						props: {}
					});
					toolbarComponent.$on('formSubmitted', (event) => {
						formData = event.detail;
						setTempMarkerOnClick();
					});
					return div;
				};
				toolbar.addTo(map);

				setTempMarkerOnClick();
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

<div class="map-container">
	<div id="map" class="map"></div>
		<div class="map-overlay">
			<img src={Logo} alt="ShredHub">
		</div>
	</div>
<div id="map"/>

<link
	rel="stylesheet"
	href="https://unpkg.com/leaflet@1.6.0/dist/leaflet.css"
	integrity="sha512-xwE/Az9zrjBIphAcBb3F6JVqxf46+CDLwfLMHloNu6KEQCAWi6HcDUbeOfBIptF7tcCzusKFjFw2yuvEpDL9wQ=="
	crossorigin=""
/>

<style>
	.map-container {
		position: relative;
		width: 100%;
		height: 100%;
	}

	.map {
		width: 100%;
		height: 100%;
	}

	.map-overlay {
    position: absolute;
    top: 5%;
    left: 50%;
	transform: translate(-50%, -50%);
    color: black;
    z-index: 1000; /* Hohe Z-Index, damit es über der Karte liegt */
  }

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
