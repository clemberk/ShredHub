<script>
	import BottomAppBar, { Section } from '@smui-extra/bottom-app-bar';
	import IconButton from '@smui/icon-button';
	import Fab, { Icon } from '@smui/fab';
</script>

<div class="bottom-app-bar-container flexor">
	<BottomAppBar variant="static" color="primary">
		<Section>
			<IconButton class="material-icons">menu</IconButton>
		</Section>
		<Section>
			<Fab aria-label="New item" color="primary">
				<Icon class="material-icons">add</Icon>
			</Fab>
		</Section>
		<Section>
			<IconButton class="material-icons" aria-label="Search">search</IconButton>
			<IconButton class="material-icons" aria-label="More">more_vert</IconButton>
		</Section>
	</BottomAppBar>
</div>

<style>
	.bottom-app-bar-container {
		width: 100%;
        height: 7%;
		border: 1px solid var(--mdc-theme-text-hint-on-background, rgba(0, 0, 0, 0.1));
		margin: 0 0 18px 0;
		background-color: var(--mdc-theme-background, #fff);
		overflow: auto;
		display: inline-block;
	}

	.flexor {
		overflow: hidden;
		display: inline-flex;
		flex-direction: column;
	}
</style>
