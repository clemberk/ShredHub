<script lang="ts">

	import type { FormData } from '../types/FormData';
	import Logo from './Logo.svelte'
	import { onMount } from 'svelte';
	import Popup from './Popup.svelte';
	import Fab, { Icon } from '@smui/icon-button';
	import { createEventDispatcher } from 'svelte';
	import SpotList from './SpotList.svelte';
	import { searchTerm } from '../store';
	import { filters } from '../store';
	import { derived } from 'svelte/store';
	import MarkerPopup from './MarkerPopup.svelte';
	import FilterMenu from './FilterMenu.svelte';

	let map : L.Map;
	let L: any;
	let markers: L.Marker[] = [];
	let tempMarker: L.Marker | null = null;
	let formData: FormData | null = null;
	let showSearchBar = false;
	let spots = []

	const filteredSpotsStore = derived(
		[searchTerm, filters],
		([$searchTerm, $filters]) => {
			let filteredSpots = spots;
			if($searchTerm.trim() != "") {
				filteredSpots = spots.filter(spot => 
					spot.title.toLowerCase().includes($searchTerm.toLowerCase()) ||
					spot.description.toLowerCase().includes($searchTerm.toLowerCase())
				);
			}

			// Filtern der Spots basierend auf den Filtern
			filteredSpots = filteredSpots.filter(spot => {
				// Überprüfen, ob der Spot regengeschützt oder ein Park ist
				if ($filters.isRainproof && !spot.rainprotected) return false;
				if ($filters.isPark && !spot.parkorstreet) return false;

				// Überprüfen der Hindernisse
				const selectedObstacles = Object.keys($filters.obstacles).filter(key => $filters.obstacles[key]);
				if (selectedObstacles.length > 0) {
					for (const obstacle of selectedObstacles) {
						if (!spot.obstacles.includes(obstacle)) {
							return false;
						}
					}
				}

				return true;
			});

			return filteredSpots;
		}
	);

	function setTempMarkerOnClick() {
		console.log("Trying to Place Marker");
		if (map && formData) {
			map.on('click', function(e) {
				setTempMarker(e.latlng);
			});
		}
	}

	function createMarkerFromSpots(spots) {
		markers.forEach(marker => map.removeLayer(marker));
		markers = []
		console.log(spots.length)

		console.log(spots.length);
		spots.forEach(spot => {
			const spotLat = parseFloat(spot.latitude);
			const spotLon = parseFloat(spot.longitude)

			if(!isNaN(spotLat) && !isNaN(spotLon)) {
				let spotMarker = L.marker([spotLat, spotLon]);
				markers.push(spotMarker);
				spotMarker.addTo(map).bindPopup();

				const popupContent = createMarkerPopupContent(spot);
			
				spotMarker.bindPopup(popupContent);

				
				console.log("Marker hinzugefügt");

			} else {
                console.warn(`Invalid coordinates for spot:`, spot);
            }
		});
	}

	function createMarkerPopupContent(spot) {
		const div = document.createElement('div');

		const popupComponent = new MarkerPopup({
			target: div,
			props: {spot}
		})

		return div;
	}

	async function importLeaflet() {
		L = await import('leaflet');
	}

	function setTempMarker(latlng: L.LatLng) {
		if (tempMarker) {
			map.removeLayer(tempMarker);
		}
		tempMarker = L.marker(latlng, { draggable: true }).addTo(map).bindPopup(getApplyMarkerButtonDiv()).openPopup();

	}

	//TODO: Wenn ein neuer Spot hinzugefügt wird, dann wird das richtige Popup noch nicht angezeigt
	function getApplyMarkerButtonDiv() {
		const div = document.createElement("div");
    	const button = document.createElement("button");
    	button.innerHTML = "Apply Marker";

		button.onclick = async function() {
			const newMarker = L.marker(tempMarker?.getLatLng()).addTo(map).bindPopup(
				`
				<strong>${formData?.title}</strong><br>
				${formData?.description}<br>
				<img src="" alt="Bild-Platzhalter" style="width: 100px; height: auto;">
				`)
				let formImageData = new FormData();
				formImageData.append('image', formData?.image as Blob);
				const imageResponse = await fetch('/api/images', {
					method: 'POST',
					body: formImageData,
				});
				const result = await imageResponse.json();
				let response = await fetch('/api/spots', {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify({
						name: formData?.title,
						description: formData?.description,
						rainprotected: formData?.isRainproof,
						parkorstreet: formData?.isPark,
						raiting: 3.0,
						imagelink: result.filePath,
						lat: tempMarker?.getLatLng().lat,
						lng: tempMarker?.getLatLng().lng,
						obstacles: formData?.obstacles
					}),
				}
				);
				if (response.ok) {
					markers.push(newMarker);
					if (tempMarker) map.removeLayer(tempMarker);
					tempMarker = null;
					formData = null;
					map.off('click');
				} else {
					console.error('Failed to add spot');
				}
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
			} else {
				console.error('Map container not found');
			}
		});

		try {
            spots = await fetch('/api/spots').then(res => res.json());

            if (L && map) {
                createMarkerFromSpots(spots);
            } else {
                console.error('Leaflet or map not initialized');
            }
        } catch (error) {
            console.error('Error fetching spots:', error);
        }
	});

	$: createMarkerFromSpots($filteredSpotsStore);

	function resizeMap() {
		if (map) {
			map.invalidateSize();
		}
	}

	const dispatch = createEventDispatcher();

    let showPopup = false;
	let showSpotList = false;
	let showFilterMenu = false;

  	const togglePopup = () => {
        showPopup = !showPopup;
        //dispatch('togglePopup', showPopup);
  	};

	const toggleFilterMenu = () => {
		showFilterMenu = !showFilterMenu;
	};

	const toggleSpotList = () => {
		showSpotList = !showSpotList;
	}

    const handleSubmit = (data) => {
		formData = data;
        dispatch("formSubmitted", data);
        togglePopup();
		map.on('click', function(e) {
			setTempMarker(e.latlng);
		})
	}

</script>

<svelte:window on:resize={resizeMap} />

<div class="map-container">
	<div id="map" class="map"></div>
		<div id="filter-button" class="map-overlay">
			<Fab on:click={() => toggleFilterMenu()}>
				<Icon class="material-icons">filter_alt</Icon>
			</Fab>
		</div>
		<div id="add-button" class="map-overlay">
			<Fab on:click={() => togglePopup()} >
				<Icon class="material-icons">add</Icon>
			</Fab>
		</div>
		<div id="list-button" class="map-overlay">
			<Fab on:click={() => toggleSpotList()} >
				<Icon class="material-icons">list</Icon>
			</Fab>
		</div>
		<div id="search-button" class="map-overlay">
			<Fab on:click={() => showSearchBar = !showSearchBar}>
				<Icon class="material-icons">search</Icon>
			</Fab>
		</div>
		<div id="logo-container" class="map-overlay">
			<Logo bind:showSearchBar = {showSearchBar} />
		</div>
		{#if showPopup}
    	<Popup onSubmit={handleSubmit} onClose={togglePopup} />
		{/if}
		{#if showSpotList}
		<SpotList onClose={toggleSpotList} />
		{/if}
		{#if showFilterMenu}
		<FilterMenu/>
		{/if}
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
		transform: translate(-50%, -50%);
		z-index: 1000;
  	}

	#logo-container {
		position: absolute;
		top: 10px;
		left: 50%;
		transform: translateX(-50%);
		z-index: 1001;
	}

	#logo {
		top: 1%;
    	left: 50%;
		color: black;
	}

	#filter-button {
		position: absolute;
		bottom: 5%;
		left: 35%;
		background-color: black;
		color: white;
		border-radius: 66%;
	}

	#add-button {
		position: absolute;
		bottom: 5%;
		left: 55%;
		background-color: black;
		color: white;
		border-radius: 66%;
	}

	#list-button {
		position: absolute;
		bottom: 5%;
		left: 45%;
		background-color: black;
		color: white;
		border-radius: 66%;
	}

	#search-button {
		position: absolute;
		bottom: 5%;
		left: 65%;
		background-color: black;
		color: white;
		border-radius: 66%;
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
