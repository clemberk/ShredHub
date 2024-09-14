<script>
  import { filters } from "../store";
  import { get } from "svelte/store";

    export let onClose;
    export let onSubmit;
  
    let title = '';
    let description = '';
    let isRainproof = false;
    let isPark = false;
    let obstacles = [];
    let images = [];
  
    const handleFileChange = (event) => {
      const files = Array.from(event.target.files);;
      if (files.length > 0) {
        images = files;
      }
    };

    const handleChange = (event) => {
      const { target } = event;
      const { id, checked } = target;
      if (id === 'isRainproof') {
        isRainproof = checked;
      } else if (id === 'isPark') {
        isPark = checked;
      }
    };
  
    const handleSubmit = (event) => {
      event.preventDefault();
      // Handle form submission logic here
      obstacles = Array.from(event.target.querySelectorAll('input.obstacle-checkbox:checked')).map((checkbox) => checkbox.value);
        const formData = {title, description, images, isRainproof, isPark, obstacles};
        const formData = {title, description, images, isRainproof, isPark, obstacles};
        onSubmit(formData); 
      };

  </script>
  
  <style>
    .popup {
      position: fixed;
      min-width: 25%;
      max-width: 25%;
      top: 50%;
      left: 100%;
      transform: translate(-100%, -50%);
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
      <h2 class="text-2xl text-center font-bold">Submit New Spot</h2>
      <form method="post" action="uploadForm" enctype="multipart/form-data" on:submit={handleSubmit}>
        <div class="p-2">
          <label class="block mb-2 text-sm font-medium" for="title">Title:</label>
          <input class="block w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg p-2.5" type="text" id="title" bind:value={title} required />
        </div>
        <div class="p-2">
          <label class="block mb-2 text-sm font-medium" for="description">Description:</label>
          <textarea class="block w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg p-2.5" id="description" bind:value={description} required></textarea>
        </div>
        <div class="p-2">
          <input class="w-4 h-4 accent-gray-900" type="checkbox" id="isRainproof" bind:value={isRainproof} on:change={handleChange} >
          <label class="pl-2" for="isRainproof"> Der Spot ist Regengeschützt </label><br>
          <input class="w-4 h-4 accent-gray-900" type="checkbox" id="isPark" bind:value={isPark} on:change={handleChange}>
          <label class="pl-2" for="isPark"> Der Spot ist ein offizieller Skatepark </label><br>
        </div>
        <hr class="p-2">
        <div>
          <h4 class="text-xl">Obstacles:</h4>
        </div>
        <div class="p-2 columns-2">
          {#each Object.keys(get(filters).obstacles) as obstacle}
            <input class="w-4 h-4 accent-gray-900 obstacle-checkbox" type="checkbox" value={obstacle} id={obstacle} on:change={handleChange}>
            <label class="pl-2" for={obstacle}> {obstacle.charAt(0).toUpperCase() + obstacle.slice(1)} </label><br>
          {/each}
        </div>
        <hr class="p-2">
        <div class="p-2">
          <h4 class="text-xl">Images:</h4>
        </div>
        <div class="p-2">
          <input class="block w-full text-sm text-gray-900 rounded-lg cursor-pointer" type="file" id="image" multiple on:change={handleFileChange} required />
          <input class="block w-full text-sm text-gray-900 rounded-lg cursor-pointer" type="file" id="image" multiple on:change={handleFileChange} required />
        </div>
        <div class="pt-2 pl-2 grid grid-cols-2 content-center">
          <button class="text-white bg-black hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2" type="submit">Place Marker</button>
          <button class="text-white bg-black hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2" type="button" on:click={onClose}>Close</button>
        </div>  
      </form>
    </div>

  
