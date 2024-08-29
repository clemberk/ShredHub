<script>
    export let spot
</script>
  
<div class="spot-card max-w-md mx-auto bg-slate-50 rounded-xl mb-1 shadow-md overflow-hidden md:max-w-2xl mt-2">
    <div class="md:flex">
        <div class="p-8">
            <h2 class="block mt-1 text-lg leading-tight font-medium text-black">{spot.title}</h2>
            <p class="mt-2 text-gray-500">{spot.description}</p>
            <div class="mt-4">
                <p class="text-sm text-gray-600">Koordinaten: {spot.latitude}, {spot.longitude}</p>
                <p class="text-sm text-gray-600">Bewertung: {spot.rating}</p>
                <p class="text-sm text-gray-600">Obstacles: {spot.obstacles}</p>
            </div>
        </div>
    </div>
</div>
     
<style>
  
</style>