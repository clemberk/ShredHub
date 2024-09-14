<script>
  import {onMount} from 'svelte';
  import { carouselImageString, openCarousel, searchTerm } from '../store';
  import { filters, markersHaveToBeUpdated } from '../store';
  import { derived } from 'svelte/store';
	import Fab, { Icon } from '@smui/icon-button';
  import ImageCarousel from './ImageCarousel.svelte';
	import { stringify } from 'postcss';


  export let onClose;
  export let spots = [];
  let filteredSpots = [];
  let addresses = {};

  // Dummy String for Testing... Replace with spot.images String eventually
  let testImageString = "https://www.leipzig.de/fileadmin/_processed_/2/9/csm_211126-LE-Skatepark-282_Steffen_Junghans_424ee7dbf4.jpg,https://heizhaus-leipzig.de/uploads/media/990x/08/788-Skatepark_HEIZHAUS_ThomasMeinel_1.jpg?v=1-0,https://ahoi-leipzig.de/fileadmin/user_upload/News/Sport/Skatepark_Parkallee_-_Foto_Karolin_Kelm.jpg";

  const filteredSpotsStore = derived(
		[searchTerm, filters],
		([$searchTerm, $filters]) => {
			filteredSpots = spots;
			if($searchTerm.trim() != "") {
				filteredSpots = spots.filter(spot => 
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

  function createObstacleString(currentSpot) {
        let resultString = "";

        for(let obstacleIndex = 0; obstacleIndex < currentSpot.obstacles.length; obstacleIndex++) {
            let currentObstacle = currentSpot.obstacles[obstacleIndex].replace(/^\w/, (c) => c.toUpperCase());

            resultString += currentObstacle;

            if (obstacleIndex != currentSpot.obstacles.length - 1) {
                resultString += ", "
            }
        }

        return resultString;
    }

  async function getAddressFromCoordinates(spotLat, spotLng, spotId) {
    try {
      const response = await fetch('http://localhost:5173/api/adress/reverse', {
        method: 'POST',
        body: JSON.stringify({ lat: spotLat, lon: spotLng })
      });

      if (!response.ok) {
        throw new Error('Could not reverse geocode coordinates');
      }

      const data = await response.json();
      let spotAddressString = data.address.road + (data.address.house_number ? " " + data.address.house_number : "") + ", " + data.address.postcode + " " + data.address.city;
      addresses[spotId] = spotAddressString;

      return data.display_name;

    } catch (error) {
        console.error(error);
        addresses[spotId] = 'Error fetching address';
    }
  }

  function imageStringToArray(str) {
    let imageStrings = [];
    let urlStrings =  str.split(',').map(item => item.trim());

    for(let string of urlStrings) {

      let parts = string.split('/');
      let fileName = "http://localhost:8000/storage/v1/object/public/spots/" + parts[parts.length - 1] ;

      imageStrings.push(fileName);
    }
    return imageStrings;
  }



  const handleOpenCarousel = (spotImageLink) => {
    let pngNameArray = imageStringToArray(spotImageLink)
    let carouselPngString = pngNameArray.join(',');

    $carouselImageString = carouselPngString;
    openCarousel.set(true);
  };

  async function deleteSpot(spotIdToDelete) {
        const confirmed = confirm('Möchtest du diesen Spot wirklich löschen?');

        if (confirmed) {
            try {
                const response = await fetch(`/api/spots/${spotIdToDelete}`, {
                    method: 'DELETE',
                });

                if (response.ok) {
                    console.log('Spot erfolgreich gelöscht');
                    filteredSpots = filteredSpots.filter(spot => spot.id != spotIdToDelete);
                    markersHaveToBeUpdated.set(true);
                } else {
                    const errorMessage = await response.text();
                    console.error('Fehler beim Löschen des Spots:', errorMessage);
                }
                } catch (error) {
                console.error('Ein Fehler ist aufgetreten:', error);
            }
        }
    }

  onMount(async () => {
    spots = await fetch('/api/spots').then(res => res.json());
    filteredSpotsStore.subscribe(value => { 
    filteredSpots = value;
  });
  for (const spot of spots) {
        if (!addresses[spot.id]) { 
          await getAddressFromCoordinates(spot.latitude, spot.longitude, spot.id);
        }
      }
  });


</script>

<div class="popup">
  <div class="close-button" on:click={onClose}>&times;</div>
  <h2 class="text-2xl text-center font-bold mb-4">Spots</h2>
  {#if filteredSpots.length === 0}
      <div class="nospotsfounddiv">
        <p>Keine Spots gefunden...</p>
      </div>
  {:else}
      <div class="spots-container">
          {#each filteredSpots as spot}
          <div class="spot-card max-w-md mx-auto bg-slate-50 rounded-xl shadow-md overflow-hidden md:max-w-2xl mt-2">
              <div class="md:flex">
                  <div class="md:shrink-0">
                      <img class="h-48 w-full object-cover md:h-full md:w-48 cursor-pointer" src={imageStringToArray(spot.imagelink)[0]} alt={spot.title} on:click={handleOpenCarousel(spot.imagelink)} />
                  </div>
                  <div class="p-4 w-full">
                      <h2 class="block mt-1 text-lg leading-tight font-medium text-black">{spot.title}</h2>
                      <p class="text-gray-500 text-xs">{spot.description}</p>
                      <div class="mt-4">
                          <p class="text-sm text-gray-600"><span class="font-bold">Adresse: </span> {addresses[spot.id] || 'Lädt...'}</p>
                          <p class="text-sm text-gray-600"><span class="font-bold">Obstacles: </span> {createObstacleString(spot)}</p>
                      </div>
                      <div>
                        <Fab class="float-right" on:click={() => deleteSpot(spot.id)}>
                          <Icon class="material-icons">delete</Icon>
                        </Fab>
                      </div>
                  </div>
              </div>
          </div>
          {/each}
      </div>
  {/if}
  <div class="mt-2 pt-2 pl-2 grid content-center">
    <button class="text-white bg-black hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2" type="button" on:click={onClose}>Close</button>
  </div>
</div>

<style>
.nospotsfounddiv {
  position: relative;
  display: flex;
  justify-content: center;
  top: 40%;
  min-height: 82%;
  max-height: 82%;
}

.close-button {
  position: absolute;
  top: 3px;
  right: 10px;
  font-size: 24px;
  cursor: pointer;
  color: black;
  z-index: 1001;
}

.popup {
    position: fixed;
    top: 50%;
    left: 50%;
    height: 70%;
    min-width: 48%;
    max-width: 48%;
    transform: translate(-50%, -50%);
    background: white;
    padding: 2rem;
    border: 1px solid #ccc;
    border-radius: 5px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    overflow-y: auto;
}

.spots-container {
    max-height: 82%;
    overflow-y: auto;
}

.spot-card {
    margin-bottom: 1rem;
}

  </style>