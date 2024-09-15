<script>
    import { filters } from '../store';
    import { searchTerm } from '../store';
    import { get } from 'svelte/store';

    export let onClose;

    let searchInput; 

    const handleSearchInput = (event) => {
        searchTerm.set(event.target.value);
    }

    function handleChange(event) {
        let { id, checked } = event.target;

        if (id.startsWith("filter-")) {
            id = id.replace("filter-", "");
        }

        if (id === 'isRainproof' || id === 'isPark') {
            filters.update(currentFilters => {
                return { ...currentFilters, [id]: checked };
            });
        } else {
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
    min-width: 25%;
    max-width: 25%;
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

.close-button {
    position: absolute;
    top: 3px;
    right: 10px;
    font-size: 24px;
    cursor: pointer;
    color: black;
    z-index: 1001;
}
</style>

<div class="popup">
    <div class="close-button" on:click={onClose}>&times;</div>
    <h2 class="text-2xl text-center font-bold">Spots Filtern</h2>
    <div class="p-2">
        <input class="block w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg p-2.5 search-bar-input" type="text" placeholder="Suche in Titel und Beschreibung..." on:input={handleSearchInput} bind:this={searchInput} />
    </div>
    <hr class="p-2">
    <div>
        <h4 class="text-xl">Eigenschaften:</h4>
    </div>
    <div class="p-2">
        <input class="w-4 h-4 accent-gray-900" type="checkbox" id="filter-isRainproof" on:change={handleChange}>
        <label class="pl-2" for="filter-isRainproof"> Der Spot ist Regengeschützt </label><br>
        <input class="w-4 h-4 accent-gray-900" type="checkbox" id="filter-isPark" on:change={handleChange}>
        <label class="pl-2" for="filter-isPark"> Der Spot ist ein offizieller Skatepark </label><br>
    </div>
    <hr class="p-2">
    
    <div>
        <h4 class="text-xl">Obstacles:</h4>
    </div>
    <div class="p-2 columns-2">
        {#each Object.keys(get(filters).obstacles) as obstacle}
            <input class="w-4 h-4 accent-gray-900" type="checkbox" id={"filter-" + obstacle} on:change={handleChange}>
            <label class="pl-2" for={"filter-" + obstacle}> {obstacle.charAt(0).toUpperCase() + obstacle.slice(1)} </label><br>
        {/each}
    </div>
    <div class="pt-2 grid pl-2 content-center">
        <button class="text-white bg-black hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2" type="button" on:click={onClose}>Schließen</button>
    </div>
</div>


