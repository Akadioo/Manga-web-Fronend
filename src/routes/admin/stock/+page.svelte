<script lang="ts">
	import { onMount } from 'svelte';
	import { getAdminStock, getAdminMangas } from '$lib/services/admin';
	import { updateStockSet, increaseStock, decreaseStock } from '$lib/services/inventory';
	import { toast } from 'svelte-sonner';

	let loading = true;
	let tomes: any[] = [];
	let filtered: any[] = [];
	let filterField = 'titulo';
	let filterText = '';
	let lowStock: any[] = [];

	
	let mangas: any[] = [];

	
	let showModal = false;
	let selectedTome: any = null;
	let actionType: 'set' | 'increase' | 'decrease' = 'set';
	let amount: number = 0;

	onMount(async () => {
		await loadStock();
	});

	async function loadStock() {
		loading = true;
		try {
			mangas = await getAdminMangas();

			tomes = await getAdminStock();
			filtered = tomes;

			
			lowStock = tomes.filter((t) => Number(t.stock) < 5);

			
			applyFilters();
		} catch (e: any) {
			toast.error('Error cargando inventario: ' + (e?.message || String(e)));
		} finally {
			loading = false;
		}
	}


	function openModal(tome: any, type: 'set' | 'increase' | 'decrease') {
		selectedTome = tome;
		actionType = type;
		amount = type === 'set' ? Number(tome.stock ?? 0) : 0;
		showModal = true;
	}

	async function confirmAction() {
		if (!selectedTome) return;

		if (amount < 0) {
			toast.error('La cantidad no puede ser negativa');
			return;
		}

		try {
			
			const tomeId = selectedTome.tomeId || selectedTome.id || selectedTome.tome?.id;

			if (!tomeId) {
				throw new Error('No se encontró el ID del tomo para actualizar el stock');
			}

			if (actionType === 'set') {
				await updateStockSet(tomeId, Number(amount));
				toast.success('Stock actualizado correctamente');
			} else if (actionType === 'increase') {
				await increaseStock(tomeId, Number(amount));
				toast.success(`Stock aumentado en +${amount}`);
			} else if (actionType === 'decrease') {
				await decreaseStock(tomeId, Number(amount));
				toast.success(`Stock reducido en -${amount}`);
			}

			showModal = false;
			selectedTome = null;

			
			await loadStock();
		} catch (e: any) {
			toast.error('Error actualizando stock: ' + (e?.message || String(e)));
		}
	}

	function normalizeTitle(tome: any) {
		return (
			tome.manga?.name ||
			tome.book_series?.name ||
			tome.bookSerie?.name ||
			tome.book_series_id ||
			'Sin título'
		);
	}


	function resolveEditorialFromManga(tome: any) {
		const mangaName = tome.manga?.name;
		if (!mangaName) return 'Sin editorial';

		const found = mangas.find((m) => m.name === mangaName);
		return found?.editorial?.name || 'Sin editorial';
	}

	function applyFilters() {
		let data = [...tomes];
		if (filterText.trim() !== '') {
			const q = filterText.toLowerCase();
			data = data.filter((t) => {
				if (filterField === 'titulo') return normalizeTitle(t).toLowerCase().includes(q);
				if (filterField === 'tomo') return String(t.volumen).toLowerCase().includes(q);
				if (filterField === 'isbn')
					return String(t.isbn || t.ean)
						.toLowerCase()
						.includes(q);
				if (filterField === 'editorial')
					return resolveEditorialFromManga(t).toLowerCase().includes(q);
				if (filterField === 'stockbajo') return Number(t.stock) < 5;
				return true;
			});
		}
		filtered = data;
		lowStock = data.filter((t) => Number(t.stock) < 5);
	}
</script>

<div class="space-y-6">
	<h1 class="text-xl font-semibold text-gray-900">Inventario</h1>

	<!-- Buscador -->
	<div class="flex flex-wrap items-center gap-2">
		<select bind:value={filterField} class="rounded-md border bg-white px-2 py-1 text-sm">
			<option value="titulo">Título</option>
			<option value="tomo">Tomo</option>
			<option value="isbn">ISBN/EAN</option>
			<option value="editorial">Editorial</option>
			<option value="stockbajo">Stock bajo</option>
		</select>

		<input
			bind:value={filterText}
			on:input={applyFilters}
			placeholder="Buscar por título, ISBN/EAN o editorial"
			class="w-80 rounded-md border bg-white px-3 py-2 text-sm outline-none"
		/>
	</div>

	{#if loading}
		<div class="rounded-lg bg-white p-6 shadow">Cargando inventario...</div>
	{:else}
		<div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
			<!-- Tabla de Stock -->
			<div class="rounded-lg bg-white p-5 shadow lg:col-span-2">
				<table class="w-full text-sm">
					<thead class="bg-gray-50 text-gray-500">
						<tr>
							<th class="px-3 py-2 text-left">Título</th>
							<th class="px-3 py-2 text-left">Tomo</th>
							<th class="px-3 py-2 text-left">ISBN/EAN</th>
							<th class="px-3 py-2 text-left">Editorial</th>
							<th class="px-3 py-2 text-left">Stock</th>
							<th class="px-3 py-2 text-left">Precio</th>
							<th class="px-3 py-2 text-left">Acciones</th>
						</tr>
					</thead>
					<tbody>
						{#each filtered as tome}
							<tr class="border-t transition hover:bg-gray-50">
								<td class="px-3 py-2">{normalizeTitle(tome)}</td>
								<td class="px-3 py-2">{tome.volumen}</td>
								<td class="px-3 py-2">{tome.isbn || tome.ean}</td>

								<td class="px-3 py-2">{resolveEditorialFromManga(tome)}</td>

								<td class="px-3 py-2 {Number(tome.stock) < 5 ? 'font-semibold text-red-600' : ''}">
									{tome.stock}
								</td>
								<td class="px-3 py-2">${tome.price}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>

			<!-- ALERTAS DE STOCK BAJO -->
			<div>
				<div class="rounded-lg bg-white p-5 shadow">
					<h2 class="mb-3 text-sm font-semibold text-red-600"> Alerta stock bajo</h2>

					{#if lowStock.length > 0}
						<table class="w-full text-sm">
							<thead class="bg-red-50 text-red-700">
								<tr>
									<th class="px-2 py-1 text-left">Manga</th>
									<th class="px-2 py-1 text-left">Volumen</th>
									<th class="px-2 py-1 text-left">Stock</th>
								</tr>
							</thead>
							<tbody>
								{#each lowStock as alert}
									<tr class="border-t">
										<td class="px-2 py-1">{normalizeTitle(alert)}</td>
										<td class="px-2 py-1">Vol. {alert.volumen}</td>
										<td class="px-2 py-1 font-semibold text-red-600">{alert.stock}</td>
									</tr>
								{/each}
							</tbody>
						</table>
					{:else}
						<p class="text-sm text-gray-500">Sin alertas.</p>
					{/if}
				</div>
			</div>
		</div>
	{/if}
</div>

<!-- MODAL PARA EDITAR STOCK -->
{#if showModal}
	<div class="fixed inset-0 flex items-center justify-center bg-black/40">
		<div class="w-80 rounded-lg bg-white p-6 shadow-lg">
			<h3 class="mb-3 text-lg font-semibold">
				{#if actionType === 'set'}
					Establecer stock
				{:else if actionType === 'increase'}
					Agregar stock
				{:else}
					Restar stock
				{/if}
			</h3>

			<p class="mb-2 text-sm text-gray-600">
				{normalizeTitle(selectedTome)} — Tomo {selectedTome?.volumen}
			</p>

			<div class="mb-4">
				<label class="mb-1 block text-xs font-semibold text-gray-700"> Cantidad </label>
				<input
					type="number"
					bind:value={amount}
					min="0"
					class="w-full rounded border px-3 py-2 text-sm outline-none"
				/>
			</div>

			<div class="flex justify-end gap-2">
				<button class="rounded bg-gray-200 px-3 py-2 text-sm" on:click={() => (showModal = false)}>
					Cancelar
				</button>
				<button class="rounded bg-blue-600 px-3 py-2 text-sm text-white" on:click={confirmAction}>
					Confirmar
				</button>
			</div>
		</div>
	</div>
{/if}
