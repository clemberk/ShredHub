<script>
    import { carouselImageString, markersHaveToBeUpdated, openCarousel, spotList } from '../store';
    import fallBackImage from '$lib/assets/fallback.png';

    export let spot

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
                const response = await fetch(`/api/spots/${spot.id}`, {
                    method: 'DELETE',
                });

                if (response.ok) {
                    spotList.update(spots => spots.filter(currentSpot => currentSpot.id != spot.id));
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

    function imageStringToArray(str) {
        let imageStrings = [];
        let urlStrings =  str ? str.split(',').map(item => item.trim()) : [];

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
                <p class="text-sm text-gray-600"><span class="font-bold">Adresse:</span> <br> {spot.adress} </p>
                <p class="text-sm text-gray-600"><span class="font-bold">Obstacles:</span> <br>{createObstacleString(spot)}</p>
                <p class=" pb-0 text-sm text-gray-600">
                    <span class="font-bold">Bilder: </span> 
                    <br>
                    <img class="w-16 h-16 rounded-md border border-gray-300 cursor-pointer inline" src={imageStringToArray(spot.imagelink)[0]} alt={spot.title} on:click={handleOpenCarousel(spot.imagelink)} onerror="this.src='{fallBackImage}'" >
                </p>
            </div>
            <button class="text-white bg-black hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2" on:click={deleteSpot}>Spot löschen</button>
        </div>
    </div>
</div>
     
<style>
  
</style>