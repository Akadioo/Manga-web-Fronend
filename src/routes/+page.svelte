<script lang="ts">
	import { onMount } from 'svelte';
	import ProductCard from '$lib/components/features/ProductCard.svelte';
	import { getAllTomes } from '$lib/services/tome';

	let featuredTomes: any[] = [];
	let isLoading = true;
	let errorMsg = '';

	onMount(async () => {
		try {
			const tomes = await getAllTomes();
			featuredTomes = tomes.slice(0, 4);
		} catch (error: any) {
			errorMsg = 'Error al cargar los tomos destacados';
			console.error(error);
		} finally {
			isLoading = false;
		}
	});
</script>

<svelte:head>
	<title>MangaNoStore - Tu tienda de mangas en Chile</title>
	<meta
		name="description"
		content="Encuentra los mejores tomos, colecciones y ediciones especiales. Envío a todo Chile."
	/>
</svelte:head>

<!-- HERO -->
<section class="bg-gradient-to-r from-red-600 to-red-800 text-white">
	<div class="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
		<h1 class="mb-6 text-4xl font-extrabold md:text-6xl">Descubre el mundo del manga</h1>

		<p class="mx-auto mb-8 max-w-2xl text-xl opacity-90 md:text-2xl">
			Los mejores títulos y ediciones especiales directamente a tus manos
		</p>

		<div class="flex flex-col justify-center gap-4 sm:flex-row">
			<a
				href="/catalogo"
				class="rounded-md bg-white px-8 py-3 text-lg font-medium text-red-600 transition hover:bg-gray-100"
			>
				Explorar Catálogo
			</a>

			<a
				href="/ofertas"
				class="rounded-md bg-red-900/50 px-8 py-3 text-lg font-medium transition hover:bg-red-900/70"
			>
				Ver Ofertas
			</a>
		</div>
	</div>
</section>

<!-- DESTACADOS -->
<section class="bg-[#0D1117] py-10 pb-6">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- TITULO -->
		<div class="mb-8 text-center">
			<h2 class="mb-3 text-3xl font-extrabold text-white md:text-4xl">Productos Destacados</h2>
			<p class="mx-auto max-w-2xl text-lg text-gray-400">
				Los tomos más populares y buscados por la comunidad
			</p>
		</div>

		<!-- LOADING -->
		{#if isLoading}
			<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
				{#each Array(4) as _}
					<div class="animate-pulse overflow-hidden rounded-xl bg-[#161b22] shadow-lg">
						<div class="h-64 bg-gray-700"></div>
						<div class="space-y-3 p-4">
							<div class="h-4 w-3/4 bg-gray-700"></div>
							<div class="h-3 w-1/2 bg-gray-700"></div>
							<div class="h-6 w-1/3 bg-gray-700"></div>
						</div>
					</div>
				{/each}
			</div>
		{:else if errorMsg}
			<div class="text-center text-red-500">{errorMsg}</div>
		{:else}
			<!-- PRODUCTOS -->
			<div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
				{#each featuredTomes as tome}
					<ProductCard
						product={{
							id: tome.id,
							title: `Volumen ${tome.volumen}`,
							image: tome.image_tomo_url,
							author: tome.manga?.author,
							category: tome.manga?.genre?.join(', '),
							editorial: tome.manga?.editorial?.name,
							price: tome.price,
							originalPrice: tome.price,
							description: tome.manga?.name,
							stock: tome.stock,
							badges: []
						}}
					/>
				{/each}
			</div>

			<!-- BOTÓN -->
			<div class="mt-6 mb-2 text-center">
				<a
					href="/catalogo"
					class="inline-block rounded-lg bg-red-600 px-8 py-3 text-lg font-bold text-white transition hover:bg-red-700"
				>
					Ver todos los productos →
				</a>
			</div>
		{/if}
	</div>
</section>
