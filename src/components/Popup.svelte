<script>
    export let isOpen = false;
    export let onClose;
    export let onSubmit;
  
    let title = '';
    let description = '';
    let image = null;
  
    const handleFileChange = (event) => {
      const file = event.target.files[0];
      if (file) {
        image = file;
      }
    };
  
    const handleSubmit = (event) => {
      event.preventDefault();
      // Handle form submission logic here
      const formData = {title, description, image};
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
      <h2>Submit New Spot</h2>
      <form on:submit={handleSubmit}>
        <div>
          <label for="title">Title:</label>
          <input type="text" id="title" bind:value={title} required />
        </div>
        <div>
          <label for="description">Description:</label>
          <textarea id="description" bind:value={description} required></textarea>
        </div>
        <div>
          <label for="image">Image:</label>
          <input type="file" id="image" accept="image/*" on:change={handleFileChange} required />
        </div>
        <button type="submit">Submit</button>
        <button type="button" on:click={onClose}>Close</button>
      </form>
    </div>

  