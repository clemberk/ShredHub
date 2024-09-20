<script>
	import { onMount } from "svelte";
  import fallBackImage from '$lib/assets/shredhub_logo.png';

    export let spotImageString;
    export let onClose;
  
    let currentIndex = 0;
    let spotImageArray = [];

    function imageStringToArray(str) {
        return str.split(',').map(item => item.trim());
      }
  
    const nextImage = () => {
      currentIndex = (currentIndex + 1) % spotImageArray.length;
    };
  
    const prevImage = () => {
      currentIndex = (currentIndex - 1 + spotImageArray.length) % spotImageArray.length;
    };

    onMount(async () => {
            spotImageArray = imageStringToArray(spotImageString);
    });
  
  </script>
  
  <style>
    .overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(5px);
    z-index: 1010;
  }

  .carousel {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 80%;
    max-width: 90vw;
    max-height: 90vh;
    z-index: 1011;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background-color: transparent;
  }

  .image-container {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 80%;
    height: 80%;
  }

  .spot-image {
    max-width: 100%; 
    max-height: 100%; 
    object-fit: contain;
  }

  .carousel-button {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    font-size: 32px;
    color: white;
    cursor: pointer;
    z-index: 1012;
    padding: 10px;
    user-select: none;
  }

  .back {
    left: 10px;
  }

  .forward {
    right: 10px;
  } 

  .dots-container {
    position: absolute;
    bottom: 20px;
    width: 100%;
    text-align: center;
    z-index: 1012;
  }

  .dots {
    display: inline-block;
    height: 10px;
    width: 10px;
    margin: 0 5px;
    background-color: white;
    border-radius: 50%;
    cursor: pointer;
    transition: background-color 0.3s;
  }

  .active-dot {
    background-color: #333; /* Aktiver Punkt */
  }
  </style>
  
  <div class="overlay" on:click={onClose}></div>
  
  <div class="carousel">
    <a class="carousel-button back" on:click={prevImage}>&#10094;</a>
    {#if spotImageArray.length > 0}
        <div class="image-container">
            <img class="spot-image" src={spotImageArray[currentIndex].length} alt="Carousel Image" onerror="this.src='{fallBackImage}'" >
        </div>
    {/if}
    <a class="carousel-button forward" on:click={nextImage}>&#10095;</a>
    <div class="dots-container">
        {#each spotImageArray as _, index}
          <span 
            class="dots {index === currentIndex ? 'active-dot' : ''}" 
            on:click={() => currentIndex = index}
          ></span>
        {/each}
      </div>
  </div>
  