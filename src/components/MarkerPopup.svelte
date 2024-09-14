<script>
    import { createEventDispatcher, onMount } from 'svelte';
    import { carouselImageString, markersHaveToBeUpdated, openCarousel } from '../store';

    export let spot
    const spotId = spot.id;
    let address;

    // Dummy String for Testing... Replace with spot.images String eventually
    let testImageString = "https://www.leipzig.de/fileadmin/_processed_/2/9/csm_211126-LE-Skatepark-282_Steffen_Junghans_424ee7dbf4.jpg,https://heizhaus-leipzig.de/uploads/media/990x/08/788-Skatepark_HEIZHAUS_ThomasMeinel_1.jpg?v=1-0,https://ahoi-leipzig.de/fileadmin/user_upload/News/Sport/Skatepark_Parkallee_-_Foto_Karolin_Kelm.jpg";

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

    async function deleteSpot() {
        const confirmed = confirm('Möchtest du diesen Spot wirklich löschen?');

        if (confirmed) {
            try {
                const response = await fetch(`/api/spots/${spotId}`, {
                    method: 'DELETE',
                });

                if (response.ok) {
                    console.log('Spot erfolgreich gelöscht');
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

    async function getAddressFromCoordinates(spotLat, spotLng) {
        try {
            const response = await fetch('http://localhost:5173/api/adress/reverse', {
                method: 'POST',
                body: JSON.stringify({ lat: spotLat, lon: spotLng })
            });

            if (!response.ok) {
                throw new Error('Could not reverse geocode coordinates');
            }

            const data = await response.json();
            address = data.address.road + (data.address.house_number ? " " + data.address.house_number : "") + ", " + data.address.postcode + " " + data.address.city;
            
            } catch (error) {
                console.error(error);
                address = 'Error fetching address';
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

    onMount(async () => {
            await getAddressFromCoordinates(spot.latitude, spot.longitude);
    });


</script>
  
<div class="max-w-lg min-w-min rounded-xl mb-1 overflow-hidden mt-2">
    <div class="md:flex">
        <div class="p-4">
            <h2 class="block mt-1 text-lg leading-tight font-medium text-black">{spot.title}</h2>
            <p class="text-gray-500">{spot.description}</p>
            <hr>
            <div class="mt-1">
                <p class="text-sm font-bold text-gray-600">{spot.rainprotected ? "Dieser Spot ist vor Regen geschützt." : "Dieser Spot ist nicht vor Regen geschützt."}</p>
                <p class="text-sm font-bold text-gray-600">{spot.parkorstreet ? "Dieser Spot ist ein offizieler Skatepark." : "Dieser Spot ist kein offizieller Skatepark."}</p>
            </div>
            <hr>
            <div class="mt-1">
                <p class="text-sm text-gray-600"><span class="font-bold">Adresse:</span> <br> {address} </p>
                <p class="text-sm text-gray-600"><span class="font-bold">Obstacles:</span> <br>{createObstacleString(spot)}</p>
                <p class=" pb-0 text-sm text-gray-600">
                    <span class="font-bold">Bilder: </span> 
                    <br>
                    <img class="w-16 h-16 rounded-md border border-gray-300 cursor-pointer inline" src={imageStringToArray(spot.imagelink)[0]} alt={spot.title} on:click={handleOpenCarousel(spot.imagelink)}>
                </p>
            </div>
            <button class="text-white bg-black hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2" on:click={deleteSpot}>Spot löschen</button>
        </div>
    </div>
</div>
     
<style>
  
</style>