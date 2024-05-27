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

	import App from '../components/App.svelte';

	
</script>
<main>	
	
</main>

<style>

</style>
