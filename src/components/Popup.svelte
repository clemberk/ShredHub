<script>
    export let onClose;
    export let onSubmit;
  
    let title = '';
    let description = '';
    let isRainproof = false;
    let isPark = false;
    let obstacles = [];
    let image = null;
  
    const handleFileChange = (event) => {
      const file = event.target.files[0];
      if (file) {
        image = file;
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
      obstacles = Array.from(event.target.querySelectorAll('input[type="checkbox"]:checked')).map((checkbox) => checkbox.value);
        const formData = {title, description, image, isRainproof, isPark, obstacles};
        onSubmit(formData); 
      };

  </script>
  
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
  
    <div class="overlay" on:click={onClose}></div>
    <div class="popup">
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
          <input class="w-4 h-4 accent-gray-900" type="checkbox" id="bank" value="bank">
          <label class="pl-2" for="bank"> Bank </label><br>
          <input class="w-4 h-4 accent-gray-900" type="checkbox" id="bowl" value="bowl">
          <label class="pl-2" for="bowl"> Bowl/Pool </label><br>
          <input class="w-4 h-4 accent-gray-900" type="checkbox" id="curb" value="curb">
          <label class="pl-2" for="curb"> Curb/Ledge </label><br>
          <input class="w-4 h-4 accent-gray-900" type="checkbox" id="flatrail" value="flatrail">
          <label class="pl-2" for="flatrail"> Flatrail </label><br>
          <input class="w-4 h-4 accent-gray-900" type="checkbox" id="gap" value="gap">
          <label class="pl-2" for="gap"> Gap </label><br>
          <input class="w-4 h-4 accent-gray-900" type="checkbox" id="halfpipe" value="halfpipe">
          <label class="pl-2" for="halfpipe"> Halfpipe </label><br>
          <input class="w-4 h-4 accent-gray-900" type="checkbox" id="handrail" value="handrail">
          <label class="pl-2" for="handrail"> Handrail </label><br>
          <input class="w-4 h-4 accent-gray-900" type="checkbox" id="kicker" value="kicker">
          <label class="pl-2" for="kicker"> Kicker/Jumpramp </label><br>
          <input class="w-4 h-4 accent-gray-900" type="checkbox" id="manualpad" value="manualpad">
          <label class="pl-2" for="manualpad"> Manualpad </label><br>
          <input class="w-4 h-4 accent-gray-900" type="checkbox" id="miniramp" value="miniramp">
          <label class="pl-2" for="miniramp"> Miniramp </label><br>
          <input class="w-4 h-4 accent-gray-900" type="checkbox" id="pole" value="pole">
          <label class="pl-2" for="pole"> Pole </label><br>
          <input class="w-4 h-4 accent-gray-900" type="checkbox" id="funbox" value="funbox">
          <label class="pl-2" for="funbox"> Funbox/Pyramide </label><br>
          <input class="w-4 h-4 accent-gray-900" type="checkbox" id="quarterpipe" value="quarterpipe">
          <label class="pl-2" for="quarterpipe"> Quarterpipe </label><br>
          <input class="w-4 h-4 accent-gray-900" type="checkbox" id="stairs" value="stairs">
          <label class="pl-2" for="stairs"> Stairs </label><br>
        </div>
        <hr class="p-2">
        <div class="p-2">
          <h4 class="text-xl">Images:</h4>
        </div>
        <div class="p-2">
          <input class="block w-full text-sm text-gray-900 rounded-lg cursor-pointer" type="file" id="image" on:change={handleFileChange} required />
        </div>
        <div class="pt-2 pl-2 grid grid-cols-2 content-center">
          <button class="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700" type="submit">Place Marker</button>
          <button class="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700" type="button" on:click={onClose}>Close</button>
        </div>  
      </form>
    </div>

  
