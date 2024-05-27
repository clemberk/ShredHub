<script>
	import Map from './Map.svelte';
	import Popup from '../components/Popup.svelte';
  	let showPopup = false;

  	const togglePopup = () => {
    showPopup = !showPopup;
  	};
</script>
<h1>Shred Hub</h1>
<button on:click={togglePopup}>Add new Spot</button>

<Popup isOpen={showPopup} onClose={togglePopup} />
<Map/>

<style>
	/* styles go here */
</style>