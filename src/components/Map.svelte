<script>
	/*
	This is an example of using Svelte features with Leaflet. Original blog post here: https://imfeld.dev/writing/leaflet_with_svelte
	
	The toolbar and the marker popups are both implemented by embedding Svelte components inside Leaflet elements. The marker and lines are toggled by updating the map from reactive statements.
	
	Any questions? Ask me at dimfeld on Twitter!
	
	Thanks to heroicons.dev for all the icons used here.
	*/
	
	import { onMount } from 'svelte';
	let map;
	let L;

	async function importLeaflet() {
		L = await import('leaflet');
	}

	onMount(async() => {
		await importLeaflet();
		requestAnimationFrame(() => {
			const mapContainer = document.getElementById('map');
			if (mapContainer) {
				map = L.map(mapContainer).setView([51.3397, 12.3731], 14.5);
				L.tileLayer(
					'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
					{	
						attribution: `&copy;<a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>,
									&copy;<a href="https://carto.com/attributions" target="_blank">CARTO</a>`,
						subdomains: 'abcd',
						maxZoom: 40,
					}
				).addTo(map);
			} else {
				console.error("Map container not found");
			}
		});
	});

	function resizeMap() {
	  if(map) { map.invalidateSize(); }
  	}

</script>

<svelte:window on:resize={resizeMap} />

<!-- <div id="map" style="width: 1680px; height: 900px"/> -->
<div id="map" style="width: 100%; height: 100%"/>

<style>

	#map :global(.marker-text) {
		text-align:center;
		font-weight:600;
		background-color:#444;
		color:#EEE;
		border-radius:0.5rem;
	}
	
	#map :global(.map-marker) {
		width:30px;
		transform:translateX(-50%) translateY(-25%);
	}
</style>

<link rel="stylesheet" href="https://unpkg.com/leaflet@1.6.0/dist/leaflet.css"
   integrity="sha512-xwE/Az9zrjBIphAcBb3F6JVqxf46+CDLwfLMHloNu6KEQCAWi6HcDUbeOfBIptF7tcCzusKFjFw2yuvEpDL9wQ=="
   crossorigin=""/>
