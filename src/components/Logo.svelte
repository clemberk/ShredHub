<script>
    import Fab, { Icon } from '@smui/icon-button';
    import { searchTerm } from '../store';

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
</script>
  
<style>
.container {
    background-color: black;
    color: white;
    padding: 10px 20px;
    border-radius: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    top: 10px;
    left: 50%;
    transform: translateX(-50%);
    transition: transform 0.3s ease-in-out;
  }

  #logo {
    font-size: 24px;
    font-weight: bold;
    display: flex;
    align-items: center;
    white-space: nowrap;
  }

  .search-bar {
    background-color: black;
    color: white;
    padding: 10px 20px;
    width: 400px;
    overflow: hidden;
    transition: width 0.3s ease-in-out;
  }

  .search-bar-input {
    background-color: black;
    color: white;
    width: 80%;
    padding: 5px;
    border: none;
    border-radius: 20px;
    outline: none;
  }
  </style>
  
  <div class="container">
    <div id="logo">ShredHub</div>
    {#if showSearchBar}
      <div class="search-bar">
        <form on:submit|preventDefault class="flex items-center">
          <input class="search-bar-input flex-1" type="" placeholder="Suche..." on:input={handleSearchInput} bind:this={searchInput}/>
          <div id="search-button" class="map-overlay flex items-center">
            <Fab type="submit" class="inline-block">
              <Icon class="material-icons inline-block">search</Icon>
            </Fab>
          </div>
        </form>
      </div>
    {/if}
  </div>
  