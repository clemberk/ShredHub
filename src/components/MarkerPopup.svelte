<script>
    export let spot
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
                <p class="text-sm text-gray-600"><span class="font-bold">Koordinaten:</span> <br> {spot.latitude}, {spot.longitude}</p>
                <p class="text-sm text-gray-600"><span class="font-bold">Bewertung:</span> <br>{spot.rating}</p>
                <p class="text-sm text-gray-600"><span class="font-bold">Obstacles:</span> <br>{spot.obstacles}</p>
            </div>
        </div>
    </div>
</div>
     
<style>
  
</style>