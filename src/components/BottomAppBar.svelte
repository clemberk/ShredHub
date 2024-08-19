<script>
	import BottomAppBar, { Section } from '@smui-extra/bottom-app-bar';
	import IconButton, { Icon } from '@smui/icon-button';
	import {Image} from '@smui/image-list';

	import img from '$lib/assets/shredhub_logo.png';

	export function triggerMenu () {
		console.log('triggerMenu');
	};
</script>

<div class="bottom-app-bar-container flexor">
	<BottomAppBar variant="static" color="primary">
		<Section>
			<IconButton class="material-icons">menu</IconButton>
		</Section>
		<Section>
			<Image src={img} alt="Shredhub Logo"/>
		</Section>
		<Section>
			<IconButton class="material-icons">add</IconButton>
			<IconButton class="material-icons" aria-label="Search" on:click={triggerMenu}>search</IconButton>
		</Section>
	</BottomAppBar>
</div>

<style>
	.bottom-app-bar-container {
		width: 100%;
		height: 7%;
		background-color: black;
		position: absolute;
		overflow: auto;
		display: inline-block;
	}

	.flexor {
		overflow: hidden;
		display: inline-flex;
		flex-direction: column;
	}
</style>
