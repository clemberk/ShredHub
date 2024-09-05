<script>
    import { filters } from '../store';
    import { searchTerm } from '../store';
    import { get } from 'svelte/store';

    export let showSearchBar = false;
    let searchInput; 

    const handleSearchInput = (event) => {
        searchTerm.set(event.target.value);
    }

    $: {
    if (showSearchBar && searchInput) {
      searchInput.focus();
    }
    }

    filters.subscribe((value) => {
        console.log("Aktuelle Filter:", value);
    });

    function handleChange(event) {
        const { id, checked } = event.target;

        if (id === 'isRainproof' || id === 'isPark') {
            filters.update(currentFilters => {
                return { ...currentFilters, [id]: checked };
            });
        } else {
            // Wenn das geänderte Element ein Obstacle ist
            filters.update(currentFilters => {
                return {
                    ...currentFilters,
                    obstacles: { ...currentFilters.obstacles, [id]: checked }
                };
            });
        }
    }
</script>

<style>
     .popup {
      position: fixed;
      top: 50%;
      left: 0%;
      transform: translate(0%, -50%);
      background: white;
      padding: 2rem;
      border: 1px solid #ccc;
      border-radius: 5px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      z-index: 1000;
    }
</style>

<div class="popup">
    <h2 class="text-2xl text-center font-bold">Filter Spots</h2>
    <div class="p-2">
        <label class="block mb-2 text-sm font-medium" for="title">Suchen:</label>
        <input class="block w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg p-2.5 search-bar-input" type="text" placeholder="Suche..." on:input={handleSearchInput} bind:this={searchInput} />
      </div>
    <div class="p-2">
        <input class="w-4 h-4 accent-gray-900" type="checkbox" id="isRainproof" on:change={handleChange}>
        <label class="pl-2" for="isRainproof"> Der Spot ist Regengeschützt </label><br>
        <input class="w-4 h-4 accent-gray-900" type="checkbox" id="isPark" on:change={handleChange}>
        <label class="pl-2" for="isPark"> Der Spot ist ein offizieller Skatepark </label><br>
    </div>
    <hr class="p-2">
    
    <!-- Obstacles Filter -->
    <div>
        <h4 class="text-xl">Obstacles:</h4>
    </div>
    <div class="p-2 columns-2">
        {#each Object.keys(get(filters).obstacles) as obstacle}
            <input class="w-4 h-4 accent-gray-900" type="checkbox" id={obstacle} on:change={handleChange}>
            <label class="pl-2" for={obstacle}> {obstacle.charAt(0).toUpperCase() + obstacle.slice(1)} </label><br>
        {/each}
    </div>
</div>


