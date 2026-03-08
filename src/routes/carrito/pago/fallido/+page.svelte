<script lang="ts">
	import { goto } from '$app/navigation';
	import Button from '$lib/components/ui/Button.svelte';
</script>

<div class="flex min-h-screen items-center justify-center bg-gray-50 py-12">
	<div class="w-full max-w-lg rounded-xl bg-white p-10 text-center shadow-lg">
		<div class="mb-6 text-7xl text-red-500">✖</div>

		<h1 class="mb-4 text-2xl font-bold">El Pago ha Fallado</h1>

		<p class="mb-6 text-gray-600">
			No pudimos procesar tu pago. Puedes intentar nuevamente o usar otro método.
		</p>

		<div class="mt-6 grid grid-cols-2 gap-4">
			<Button variant="outline" on:click={() => goto('/carrito/pago')}>Reintentar Pago</Button>

			<Button class="bg-gray-800 hover:bg-black" on:click={() => goto('/catalogo')}>
				Volver al Catálogo
			</Button>
		</div>
	</div>
</div>
