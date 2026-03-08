<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import Button from '$lib/components/ui/Button.svelte';

	import { cart } from '$lib/stores/cart';

	onMount(() => {
		cart.clear();

		setTimeout(() => {
			goto('/catalogo');
		}, 6000);
	});
</script>

<div class="flex min-h-screen items-center justify-center bg-gray-50 py-12">
	<div class="w-full max-w-lg rounded-xl bg-white p-10 text-center shadow-lg">

		<h1 class="mb-4 text-2xl font-bold">¡Pago Aprobado!</h1>

		<p class="mb-6 text-gray-600">
			Hemos recibido tu pago correctamente. Pronto comenzaremos a preparar tu pedido.
		</p>

		<div class="mb-4 text-sm text-gray-400">Serás redirigido al catálogo en unos segundos…</div>

		<Button class="w-full" on:click={() => goto('/catalogo')}>Volver al Catálogo</Button>
	</div>
</div>
