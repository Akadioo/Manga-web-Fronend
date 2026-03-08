<script lang="ts">
	import ProductCard from '$lib/components/features/ProductCard.svelte';
	import type { Product } from '$lib/types';

	export let data;
	let tomes = data.tomes;

	let search = '';
	let products: Product[] = [];

	function mapTomoToProduct(tomo: any): Product {
		return {
			id: tomo.id,
			title: `Volumen ${tomo.volumen}`,
			author: tomo.manga?.author,
			price: tomo.price,
			originalPrice: tomo.price,
			image: tomo.image_tomo_url,
			category: tomo.manga?.genre?.join(', '),
			editorial: tomo.manga?.editorial?.name,
			description: tomo.manga?.name,
			stock: tomo.stock,
			badges: [],
			rating: 5,
			reviewCount: 0
		};
	}

	products = tomes.map(mapTomoToProduct);

	function filterSearch() {
		const term = search.toLowerCase();
		products = tomes
			.map(mapTomoToProduct)
			.filter(
				(p: Product) =>
					p.title.toLowerCase().includes(term) ||
					p.author?.toLowerCase().includes(term) ||
					p.category?.toLowerCase().includes(term) ||
					p.editorial?.toLowerCase().includes(term)
			);
	}
</script>

<div class="min-h-screen bg-[#0D1117] pt-10 pb-20 text-white">
	<a
		href="/catalogo"
		class="mb-6 ml-6 inline-flex items-center gap-2 rounded-lg bg-gray-800 px-4
		       py-2 text-gray-200 transition-colors duration-200 hover:bg-gray-700"
	>
		<span class="text-lg">←</span> Volver al catálogo
	</a>

	<h2 class="mb-4 text-center text-3xl font-bold">Volúmenes disponibles</h2>

	<div class="mb-10 flex justify-center">
		<input
			type="text"
			bind:value={search}
			on:input={filterSearch}
			placeholder="Buscar volúmenes por número, autor, editorial o género..."
			class="w-full max-w-xl rounded-xl border border-gray-300 bg-white px-5 py-3 text-black shadow-md focus:ring-2 focus:ring-red-500 focus:outline-none"
		/>
	</div>

	{#if !products.length}
		<p class="text-center text-gray-300">No hay tomos registrados para este manga.</p>
	{:else}
		<div class="grid grid-cols-2 gap-6 px-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
			{#each products as product}
				<ProductCard {product} />
			{/each}
		</div>
	{/if}
</div>
