<script lang="ts">
	import { setAuthUser } from '$lib/stores/auth';
	import { onMount } from 'svelte';

	onMount(async () => {
		try {
			const res = await fetch('/users/fields');
			if (res.ok) {
				const user = await res.json();
				await setAuthUser(user);
			} else {
				await setAuthUser(null as any);
			}
		} catch (err) {
			console.error('Error al obtener sesión:', err);
			await setAuthUser(null as any);
		}
	});
</script>

<slot />
