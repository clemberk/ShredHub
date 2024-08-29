<script>
  import {onMount} from 'svelte';
  import { searchTerm } from '../store';
  import { derived } from 'svelte/store';

  export let onClose;

  export let spots = [];
  let filteredSpots = [];

  const filteredSpotsStore = derived(
    [searchTerm],
    ([$searchTerm]) => {
      if($searchTerm.trim() === "") {
        return spots;
      }
      return spots.filter(spot =>
        spot.title.toLowerCase().includes($searchTerm.toLowerCase()) ||
        spot.description.toLowerCase().includes($searchTerm.toLowerCase())
      );
    }
  );

  onMount(async () => {
    spots = await fetch('/api/spots').then(res => res.json());
    filteredSpotsStore.subscribe(value => { 
    filteredSpots = value;
  });
  });


</script>

<div class="overlay h-1/2" on:click={onClose}></div>
<div class="popup">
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
                      <img class="h-48 w-full object-cover md:h-full md:w-48" src={spot.image} alt={spot.title} />
                  </div>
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
          {/each}
      </div>
  {/if}
</div>




<style>
.overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    z-index: 999;
}

.nospotsfounddiv {
  position: relative;
  display: flex;
  justify-content: center;
  top: 40%;
}

.popup {
    position: fixed;
    top: 50%;
    left: 50%;
    height: 70%;
    width: 80%;
    max-width: 800px;
    transform: translate(-50%, -50%);
    background: white;
    padding: 2rem;
    border: 1px solid #ccc;
    border-radius: 5px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    overflow-y: auto; /* Ermöglicht Scrollen innerhalb des Popups */
}

.spots-container {
    max-height: 100%;
    overflow-y: auto; /* Falls die Liste der Spots länger als das Popup ist */
}

.spot-card {
    margin-bottom: 1rem;
}

  </style>