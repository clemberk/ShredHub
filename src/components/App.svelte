<script>
	import BottomAppBar from './BottomAppBar.svelte';
	import Map from './Map.svelte';
</script>

<div class="flexy">
	<div class="map-wrapper">
		<Map />
	</div>
	<BottomAppBar />
</div>

<style>
	.map-wrapper {
		z-index: 0;
		height: 100%;
		flex-basis: 0;
		display: block;
		flex-grow: 1;
		overflow: auto;
		}
	.flexy {
		height: 100%;
		display: flex;
		flex-wrap: wrap;
	}
</style>
