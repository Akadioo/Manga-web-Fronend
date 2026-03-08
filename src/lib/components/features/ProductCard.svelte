<script lang="ts">
	import type { Product } from '$lib/types';
	import { cart } from '$lib/stores/cart';
	import { formatCurrency } from '$lib/utils/formatters';
	import { toast } from 'svelte-sonner';
	import { get } from 'svelte/store';

	export let product: Product;
	let added = false;

	function addToCart() {
		const cartState = get(cart);
		const existingItem = cartState.items.find((item) => item.product.id === product.id);

		if (existingItem && existingItem.quantity >= product.stock) {
			toast.error('No puedes agregar más de lo disponible en stock');
			return;
		}

		if (product.stock <= 0) {
			toast.error('Este producto está agotado');
			return;
		}

		cart.addItem(product, 1);
		added = true;
		setTimeout(() => (added = false), 1200);
	}
</script>

<button
	on:click={addToCart}
	disabled={added || product.stock <= 0}
	class="cursor-pointer rounded-2xl bg-white p-3 text-left shadow-md transition-all duration-300 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
	aria-label={`Ver detalles de ${product.title}`}
>
	<!-- Imagen con mismo aspect ratio -->
	<div
		class="flex aspect-[400/591] w-full items-center justify-center overflow-hidden rounded-xl bg-gray-100"
	>
		<img src={product.image} alt={product.title} class="h-full w-full object-contain" />
	</div>

	<!-- Título y autor -->
	<h3 class="mt-4 line-clamp-2 text-base font-bold text-gray-900">{product.title}</h3>
	<p class="truncate text-sm text-gray-700">{product.author}</p>

	<!-- Categoría y editorial -->
	<p class="truncate text-xs text-gray-500">
		{product.category} | {product.editorial}
	</p>

	<!-- Precio -->
	<div class="mt-2 flex items-center space-x-2">
		<span class="text-base font-bold text-gray-900">{formatCurrency(product.price)}</span>
		{#if product.originalPrice && product.originalPrice > product.price}
			<span class="text-xs text-gray-500 line-through">{formatCurrency(product.originalPrice)}</span
			>
		{/if}
	</div>

	<!-- Stock -->
	<span
		class={`mt-1 inline-block rounded px-2 py-1 text-xs font-semibold ${
			product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-600'
		}`}
	>
		{product.stock > 0 ? `Stock: ${product.stock}` : 'Agotado'}
	</span>

	<!-- Botón agregar dentro de la card -->
	<div class="mt-3">
		<span
			class="block w-full rounded-lg bg-red-600 px-4 py-2 text-center text-sm font-semibold text-white transition-all duration-200 hover:bg-red-700 active:scale-95 disabled:opacity-50"
		>
			{#if added}
				Agregado
			{:else}
				{product.stock > 0 ? 'Agregar al carrito' : 'Agotado'}
			{/if}
		</span>
	</div>
</button>
