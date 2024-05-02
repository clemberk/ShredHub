<script>
    import { onMount } from 'svelte';

	async function detectSWUpdate() {
		const registeredServiceWorker = await navigator.serviceWorker.ready;

		registeredServiceWorker.addEventListener('updatefound', () => {
			const newServiceWorker = registeredServiceWorker.installing;
			
			newServiceWorker?.addEventListener('statechange', () => {
				if (newServiceWorker.state === 'installed') {
					const update = confirm('A new version is available. Do you want to update?');
					if (update) {
						newServiceWorker.postMessage({ type: 'SKIP_WAITING' });
						window.location.reload();
					}
				}
			});
		})
	}

	onMount(() => {
		if ('serviceWorker' in navigator) {
			detectSWUpdate();
		}
	});

</script>

<div class="app">

	<main>
		<p>Hello world</p>
	</main>

</div>

<style>
	.app {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}

	main {
		flex: 1;
		display: flex;
		flex-direction: column;
		padding: 1rem;
		width: 100%;
		max-width: 64rem;
		margin: 0 auto;
		box-sizing: border-box;
	}
</style>
