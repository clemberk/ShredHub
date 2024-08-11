<script>
    import Popup from "./Popup.svelte";
    import { createEventDispatcher } from 'svelte';
	const dispatch = createEventDispatcher();

    let showPopup = false;

  	const togglePopup = () => {
        showPopup = !showPopup;
        //dispatch('togglePopup', showPopup);
  	};

    const handleSubmit = (data) => {
        dispatch("formSubmitted", data);
        togglePopup();
    }
</script>

<button type="button" on:click={togglePopup} title="Add Spot">Add new Spot</button>
{#if showPopup}
    <Popup onSubmit={handleSubmit} isOpen={showPopup} onClose={togglePopup} />
{/if}

<style>

</style>