<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';

	interface Manga {
		id: string;
		name: string;
		author: string;
		genre: string | string[];
		image_url: string;
	}

	let mangas: Manga[] = [];
	let filtered: Manga[] = [];
	let loading = true;
	let error = '';
	let search = '';

	onMount(async () => {
		try {
			const res = await fetch(`${import.meta.env.VITE_PUBLIC_API_URL}/mangas`);
			if (!res.ok) throw new Error(`Error ${res.status}`);
			mangas = await res.json();
			filtered = mangas;
		} catch (err) {
			console.error(err);
			error = 'No se pudieron cargar los mangas.';
		} finally {
			loading = false;
		}
	});

	function filterSearch() {
		const term = search.trim().toLowerCase();

		if (!term) {
			filtered = mangas;
			return;
		}

		filtered = mangas.filter((m) => {
			const name = m.name?.toLowerCase() || '';
			const author = m.author?.toLowerCase() || '';

			const genre = Array.isArray(m.genre)
				? m.genre.join(' ').toLowerCase()
				: m.genre?.toLowerCase() || '';

			return name.includes(term) || author.includes(term) || genre.includes(term);
		});
	}

	function goToDetail(id: string) {
		goto(`/catalogo/${id}`);
	}
</script>

<div class="min-h-screen bg-[#0D1117] pt-10 pb-20 text-white">
	<h1 class="mt-10 mb-2 text-center text-4xl font-extrabold">Nuestro Catálogo</h1>
	<p class="mb-10 text-center text-lg text-gray-300">Explora y encuentra tu siguiente lectura</p>

	<div class="mb-10 flex justify-center">
		<input
			type="text"
			bind:value={search}
			on:input={filterSearch}
			placeholder="Buscar por nombre, autor o género..."
			class="w-full max-w-xl rounded-xl border border-gray-300 bg-white px-5 py-3 text-black
			       shadow-sm focus:ring-2 focus:ring-red-500 focus:outline-none"
		/>
	</div>

	{#if loading}
		<p class="text-center text-gray-400">Cargando mangas...</p>
	{:else if error}
		<p class="text-center text-red-500">{error}</p>
	{:else if filtered.length === 0}
		<p class="text-center text-gray-400">No se encontraron resultados.</p>
	{:else}
		<div class="grid grid-cols-2 gap-6 px-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
			{#each filtered as manga}
				<button
					type="button"
					class="cursor-pointer rounded-2xl bg-white p-3 text-left shadow-md transition-all duration-300 hover:shadow-xl"
					on:click={() => goToDetail(manga.id)}
					aria-label={`Ver detalles de ${manga.name}`}
				>
					<div class="aspect-[400/591] w-full overflow-hidden rounded-xl bg-white">
						<img src={manga.image_url} alt={manga.name} class="h-full w-full object-contain" />
					</div>

					<h3 class="mt-4 line-clamp-2 text-base font-bold text-gray-900">{manga.name}</h3>
					<p class="truncate text-sm text-gray-700">{manga.author}</p>
					<p class="truncate text-xs text-red-600 italic">
						{Array.isArray(manga.genre) ? manga.genre.join(', ') : manga.genre}
					</p>
				</button>
			{/each}
		</div>
	{/if}
</div>
