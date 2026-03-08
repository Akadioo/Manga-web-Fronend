<script lang="ts">
	import { goto } from '$app/navigation';
	import Button from '$lib/components/ui/Button.svelte';
</script>

<div class="flex min-h-screen items-center justify-center bg-gray-50 py-12">
	<div class="w-full max-w-lg rounded-xl bg-white p-10 text-center shadow-lg">
		<div class="mb-6 text-7xl text-yellow-500">⏳</div>

		<h1 class="mb-4 text-2xl font-bold">Pago en Revisión</h1>

		<p class="mb-6 text-gray-600">
			Tu pago está siendo verificado por MercadoPago. Te notificaremos cuando se confirme.
		</p>

		<Button class="w-full" on:click={() => goto('/catalogo')}>Volver al Catálogo</Button>
	</div>
</div>
