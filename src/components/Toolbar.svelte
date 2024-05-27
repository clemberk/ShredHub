<script>
    import Popup from "./Popup.svelte";
    import { createEventDispatcher } from 'svelte';
	const dispatch = createEventDispatcher();

    let showPopup = false;

  	const togglePopup = () => {
        showPopup = !showPopup;
        dispatch('togglePopup', showPopup);
  	};
</script>

<button type="button" on:click={togglePopup} title="Add Spot">Add new Spot</button>
<Popup isOpen={showPopup} onClose={togglePopup} />

<style>

</style>