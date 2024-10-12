<script lang="ts">

	import type { FormData } from '../types/FormData';
	import Logo from './Logo.svelte'
	import { onMount } from 'svelte';
	import Popup from './Popup.svelte';
	import Fab, { Icon } from '@smui/icon-button';
	import { createEventDispatcher } from 'svelte';
	import SpotList from './SpotList.svelte';
	import { openCarousel, searchTerm, carouselImageString, spotList } from '../store';
	import { filters } from '../store';
	import { markersHaveToBeUpdated } from '../store';
	import { derived } from 'svelte/store';
	import MarkerPopup from './MarkerPopup.svelte';
	import FilterMenu from './FilterMenu.svelte';
	import ImageCarousel from './ImageCarousel.svelte';
	import fallBackImage from '$lib/assets/fallback.png';

	let map : L.Map;
	let L: any;
	let markers: L.Marker[] = [];
	let tempMarker: L.Marker | null = null;
	let formData: FormData | null = null;
	let showPopup = false;
	let showSpotList = false;
	let showFilterMenu = false;
	let showCarousel = false;
	let spotImageString = "";
	let isOnline = navigator.onLine;

	const dispatch = createEventDispatcher();

	markersHaveToBeUpdated.subscribe(value => {
		if (value) {
			updateMarkers(); 
		}
  	});

	spotList.subscribe(spots => {
		if (spots && spots.length > 0) {
			updateMarkers();  // Call updateMarkers whenever spotList changes
		}
	});

	openCarousel.subscribe(value => {
		if(value) {
			spotImageString = $carouselImageString
			showCarousel = true;	
		}
	})

	const filteredSpotsStore = derived(
		[searchTerm, filters, spotList],
		([$searchTerm, $filters, $spotList]) => {
			
			let filteredSpots = $spotList;
			if($searchTerm.trim() != "") {
				filteredSpots = $spotList.filter(spot => 
					spot.title.toLowerCase().includes($searchTerm.toLowerCase()) ||
					spot.description.toLowerCase().includes($searchTerm.toLowerCase())
				);
			}

			filteredSpots = filteredSpots.filter(spot => {
				if ($filters.isRainproof && !spot.rainprotected) return false;
				if ($filters.isPark && !spot.parkorstreet) return false;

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

	async function importLeaflet() {
		L = await import('leaflet');
	}

	onMount(async () => {
		await importLeaflet();
		window.addEventListener('online', handleNetworkChange)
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

		spotList.set(await fetch('/api/spots').then(res => res.json()));
		
		updateMarkers();
	});

	function handleNetworkChange() {
		if (isOnline) {
			setTimeout(() => {
				updateMarkers();
			}, 1000);
			
		}
	}

	function createMarkerFromSpots(spots) {
		markers.forEach(marker => map.removeLayer(marker));
		markers = []

		spots.forEach(spot => {
			const spotLat = parseFloat(spot.latitude);
			const spotLon = parseFloat(spot.longitude)

			if(!isNaN(spotLat) && !isNaN(spotLon)) {
				let spotMarker = L.marker([spotLat, spotLon]);

				const popupContent = createMarkerPopupContent(spot);
				popupContent.addEventListener('delete', e => updateMarkers);

				markers.push(spotMarker);
				spotMarker.addTo(map).bindPopup(popupContent);

			} else {
                console.warn(`Invalid coordinates for spot:`, spot);
            }
		});
	}

	function createMarkerPopupContent(spot) {
		const div = document.createElement('div');
		
		const popupComponent = new MarkerPopup({
			target: div,
			props: {
				spot: spot,
			}
		})
		
		return div;
	}

	function setTempMarker(latlng: L.LatLng) {
		if (tempMarker) {
			map.removeLayer(tempMarker);
		}
		tempMarker = L.marker(latlng, { draggable: true }).addTo(map).bindPopup(getApplyMarkerButtonDiv()).openPopup();
	}

	function getApplyMarkerButtonDiv() {
		const div = document.createElement("div");
    	const button = document.createElement("button");
    	button.innerHTML = "Apply Marker";

		button.onclick = postNewSpot;
			
    	div.appendChild(button);
	
		return div;
	}

	async function postNewSpot() {
		let formImageData = new FormData();
		let imageArray = [];
		
		for (const image of formData?.images) {
			formImageData.append('image', image as Blob);

			const imageResponse = await fetch('/api/images', {
				method: 'POST',
				body: formImageData,
			});

			let imageString = "";
			if (imageResponse.status === 200) {
				const result = await imageResponse.json();
				imageString = result.filePath;
				imageArray.push(imageString);
			} else if (imageResponse.status === 202) {
				console.log('No image uploaded. Request stored in storage');
				imageString = "";
			}
		}

		let adress = await getAddressFromCoordinates(tempMarker?.getLatLng().lat, tempMarker?.getLatLng().lng);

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
				imagelink: imageArray.toString(),
				lat: tempMarker?.getLatLng().lat,
				lng: tempMarker?.getLatLng().lng,
				obstacles: formData?.obstacles,
				adress: adress
			}),
		});

		if (response.ok) {
			spotList.update(currentSpots => [
					...currentSpots,
					{
						title: formData?.title || '',
						description: formData?.description || '',
						rainprotected: formData?.isRainproof || false,
						parkorstreet: formData?.isPark || false,
						raiting: 3.0,
						imagelink: imageArray.toString(),
						latitude: tempMarker?.getLatLng()?.lat || 0,
						longitude: tempMarker?.getLatLng()?.lng || 0,
						obstacles: formData?.obstacles || [],
						adress: adress
					}
				]);

			if (tempMarker) map.removeLayer(tempMarker);
			tempMarker = null;
			formData = null;
			map.off('click');
		}
		else {
			console.error('Failed to add spot');
		}
		updateMarkers();
	}

	async function updateMarkers() {
		if (navigator.onLine) {
			try {
				if (L && map) {
					createMarkerFromSpots($spotList);
				} else {
					console.error('Leaflet or map not initialized');
				}
			} catch (error) {
				console.error('Error fetching spots:', error);
				spotList.set([]);
			}
		} else {
			if (L && map) {
				createMarkerFromSpots($spotList);
			} else {
				console.error('Leaflet or map not initialized');
			}
		}
		markersHaveToBeUpdated.set(false);
	}

	async function getAddressFromCoordinates(spotLat, spotLng) {
        try {
            const response = await fetch('api/adress/reverse', {
                method: 'POST',
                body: JSON.stringify({ lat: spotLat, lon: spotLng })
            });

            if (!response.ok) {
                console.error('Could not reverse geocode coordinates');
                return 'Error fetching address';
            } else if (response.status === 202) {
				return 'Adress not requested yet. Will be synced';
			} else {
				const data = await response.json();
				return data.address.road + (data.address.house_number ? " " + data.address.house_number : "") + ", " + data.address.postcode + " " + data.address.city;
			}
        } catch (error) {
            console.error(error);
            return 'Error fetching address';
        }
    }

	$: createMarkerFromSpots($filteredSpotsStore);

	function resizeMap() {
		if (map) {
			map.invalidateSize();
		}
	}

  	const togglePopup = () => {
        showPopup = !showPopup;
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

	const handleCloseCarousel = () => {
		openCarousel.set(false);
		showCarousel = false;
		$carouselImageString = "";
	}

</script>

<svelte:window on:resize={resizeMap} />

<div class="map-container">
	<div id="map" class="map"></div>
	{#if showCarousel}
		<ImageCarousel {spotImageString} onClose={handleCloseCarousel} />
  	{/if}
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
		<div id="logo-container" class="map-overlay">
			<Logo/>
		</div>
		{#if showPopup}
    	<Popup onSubmit={handleSubmit} onClose={togglePopup} />
		{/if}
		{#if showSpotList}
		<SpotList onClose={toggleSpotList} />
		{/if}
		{#if showFilterMenu}
		<FilterMenu onClose={toggleFilterMenu}/>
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
		left: 40%;
		background-color: black;
		color: white;
		border-radius: 66%;
	}

	#list-button {
		position: absolute;
		bottom: 5%;
		left: 50%;
		background-color: black;
		color: white;
		border-radius: 66%;
	}

	#add-button {
		position: absolute;
		bottom: 5%;
		left: 60%;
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
