<script>
    export let onClose;
    import {onMount} from 'svelte';
    export let spots = [];

    onMount(async () => {
      spots = await fetch('/api/spots').then(res => {
        let result = res.json()
        console.log(result);
        return result;
      });
    });

</script>
<div class="overlay" on:click={onClose}></div>
<div class="popup">
{#if spots.length === 0}
  <p>Loading...</p>
{:else}
  {#each spots as spot}
    <div>
        <h2>{spot.title}</h2>
        <p>{spot.description}</p>
        <p>{spot.latitude}, {spot.longitude}</p>
        <p>{spot.rating}</p>
        <p>{spot.obstacles}</p>
        <img src={spot.image} alt={spot.title} />
    </div>
    {/each}
{/if}
</div>



<style>
    .popup {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: white;
      padding: 2rem;
      border: 1px solid #ccc;
      border-radius: 5px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      z-index: 1000;
    }
    .overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      z-index: 999;
    }
  </style>