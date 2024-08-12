<script>
	import BottomAppBar, { Section } from '@smui-extra/bottom-app-bar';
	import IconButton from '@smui/icon-button';
	import Fab, { Icon } from '@smui/fab';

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
			<IconButton class="material-icons">add</IconButton>
		</Section>
		<Section>
			<IconButton class="material-icons" aria-label="Search" on:click={triggerMenu}>search</IconButton>
		</Section>
	</BottomAppBar>
</div>

<style>
	.bottom-app-bar-container {
		width: 100%;
		height: 7%;
		position: absolute;
		bottom: 0;
		border: 1px solid var(--mdc-theme-text-hint-on-background, rgba(0, 0, 0, 0.1));
		background-color: var(--mdc-theme-background, #fff);
		overflow: auto;
		display: inline-block;
		z-index: 1000;
	}

	.flexor {
		overflow: hidden;
		display: inline-flex;
		flex-direction: column;
	}
</style>
