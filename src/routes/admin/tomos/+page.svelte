<script lang="ts">
	import { onMount } from 'svelte';
	import {
		getAdminMangas,
		getAdminTomesBySerie,
		createAdminTome,
		updateAdminTome,
		deleteAdminTome
	} from '$lib/services/admin';
	import { toast } from 'svelte-sonner';
	import { fade } from 'svelte/transition';

	
	let mangas: any[] = [];
	let filteredMangas: any[] = [];
	let selectedMangaId: string | null = null;
	let showForm = false;
	let editing: any = null;
	let loading = true;

	let filterText = '';

	
	let tomesByManga: Record<string, any[]> = {};

	let loadingTomes: Record<string, boolean> = {};

	let loadingSubmit = false;


	const PAGE_SIZE = 10;
	let tomePagination: Record<
		string,
		{
			page: number;
			pageSize: number;
			total: number;
		}
	> = {};

	let tomeFilterFieldByManga: Record<string, string> = {};
	let tomeFilterValueByManga: Record<string, string> = {};


	type TomeSortField = 'volumen' | 'price' | 'stock';

	type TomeSort = {
		field: TomeSortField | null;
		direction: 'asc' | 'desc';
	};

	let tomeSortByManga: Record<string, TomeSort> = {};


	let form = {
		volumen: '',
		isbn: '',
		type: '',
		ean: '',
		price: '',
		stock: '',
		book_series_id: '',
		image: null as File | null
	};

	let imagePreview: string | null = null;

	onMount(async () => {
		await loadMangas();
		loading = false;
	});

	async function loadMangas() {
		try {
			mangas = await getAdminMangas();
			filteredMangas = mangas;
		} catch (e) {
			console.error(e);
			toast.error('Error cargando mangas');
		}
	}

	async function fetchTomes(mangaId: string, page = 1) {
		try {
			loadingTomes[mangaId] = true;

			const limit = PAGE_SIZE;
			const offset = (page - 1) * PAGE_SIZE;

			const res: any = await getAdminTomesBySerie(mangaId, { limit, offset });

			const data = res?.data ?? res ?? [];
			const total = typeof res?.total === 'number' ? res.total : data.length;

			tomesByManga[mangaId] = data;

			tomePagination[mangaId] = {
				page,
				pageSize: PAGE_SIZE,
				total
			};
		} catch (e) {
			console.error(e);
			tomesByManga[mangaId] = [];
			toast.error('Error cargando tomos');
		} finally {
			loadingTomes[mangaId] = false;
		}
	}

	async function toggleManga(mangaId: string) {
		if (selectedMangaId === mangaId) {
			selectedMangaId = null;
			return;
		}

		selectedMangaId = mangaId;

		if (tomesByManga[mangaId] && tomesByManga[mangaId].length > 0) return;

		await fetchTomes(mangaId, tomePagination[mangaId]?.page ?? 1);
	}

	function getTomesByManga(mangaId: string) {
		return tomesByManga[mangaId] ?? [];
	}

	function hasAnyTomes(mangaId: string) {
		return getTomesByManga(mangaId).length > 0;
	}

	function getFilteredSortedTomes(mangaId: string) {
		let tomes = getTomesByManga(mangaId);

		const field = tomeFilterFieldByManga[mangaId] ?? '';
		const value = (tomeFilterValueByManga[mangaId] ?? '').trim().toLowerCase();

		if (field && value) {
			tomes = tomes.filter((t) => {
				const v = String(t[field] ?? '').toLowerCase();
				return v.includes(value);
			});
		}

		const sort = tomeSortByManga[mangaId];

		if (sort?.field) {
			const field = sort.field;
			const dir = sort.direction === 'asc' ? 1 : -1;

			tomes = [...tomes].sort((a, b) => {
				const av = Number(a[field]) || 0;
				const bv = Number(b[field]) || 0;

				if (av < bv) return -1 * dir;
				if (av > bv) return +1 * dir;
				return 0;
			});
		}

		return tomes;
	}

	function toggleSort(mangaId: string, field: TomeSortField) {
		const current = tomeSortByManga[mangaId];

		if (current?.field === field) {
			tomeSortByManga[mangaId] = {
				field,
				direction: current.direction === 'asc' ? 'desc' : 'asc'
			};
		} else {
			tomeSortByManga[mangaId] = {
				field,
				direction: 'asc'
			};
		}
	}

	async function changePage(mangaId: string, newPage: number) {
		const info = tomePagination[mangaId];
		const totalPages = info ? Math.ceil(info.total / info.pageSize) : 1;

		if (newPage < 1 || newPage > totalPages) return;

		await fetchTomes(mangaId, newPage);
	}

	function handleFile(e: Event) {
		const target = e.target as HTMLInputElement;
		const file = target.files?.[0];
		if (file) {
			form.image = file;
			imagePreview = URL.createObjectURL(file);
		}
	}

	function openCreate(mangaId: string) {
		editing = null;

		form = {
			volumen: '',
			isbn: '',
			type: '',
			ean: '',
			price: '',
			stock: '',
			book_series_id: mangaId,
			image: null
		};

		imagePreview = null;
		showForm = true;
	}

	function openEdit(tome: any) {
		editing = tome;

		form = {
			volumen: tome.volumen,
			isbn: tome.isbn,
			type: tome.type,
			ean: tome.ean,
			price: tome.price,
			stock: tome.stock,
			book_series_id: tome.book_series_id ?? tome.manga?.id,
			image: null
		};

		imagePreview = tome.image_tomo_url || null;
		showForm = true;
	}

	async function submitForm() {
		try {
			loadingSubmit = true;

			if (!form.book_series_id) {
				toast.error('Debes seleccionar un manga');
				return;
			}

			const mangaId = form.book_series_id;

			if (editing) {
				await updateAdminTome(editing.id, form);
				toast.success('Tomo actualizado correctamente');
			} else {
				const fd = new FormData();
				Object.entries(form).forEach(([k, v]) => {
					if (k !== 'image') fd.append(k, String(v));
				});
				if (form.image instanceof File) fd.append('image', form.image);

				await createAdminTome(fd);
				toast.success('Tomo creado correctamente');
			}

			showForm = false;

			const currentPage = tomePagination[mangaId]?.page ?? 1;
			await fetchTomes(mangaId, currentPage);

			selectedMangaId = mangaId;
		} catch (e) {
			console.error(e);
			toast.error('Error al guardar el tomo');
		} finally {
			loadingSubmit = false;
		}
	}

	async function removeTome(mangaId: string, id: string) {
		if (!confirm('¿Seguro que quieres eliminar este tomo?')) return;

		try {
			await deleteAdminTome(id);

			const currentPage = tomePagination[mangaId]?.page ?? 1;
			await fetchTomes(mangaId, currentPage);

			toast.success('Tomo eliminado correctamente');
		} catch (e) {
			console.error(e);
			toast.error('Error al eliminar el tomo');
		}
	}

	function applyFilters() {
		const q = filterText.toLowerCase();
		filteredMangas = mangas.filter((m) => m.name.toLowerCase().includes(q));
	}
</script>

<div class="space-y-6">
	<h1 class="text-xl font-semibold text-gray-900">Tomos</h1>

	<!-- ============================
	       BUSCADOR DE MANGAS
	     ============================ -->
	<div class="flex items-center gap-2">
		<input
			bind:value={filterText}
			on:input={applyFilters}
			placeholder="Buscar manga..."
			class="w-80 rounded-md border bg-white px-3 py-2 text-sm"
		/>
	</div>

	<!-- ============================
	       SKELETON (MANGAS)
	     ============================ -->
	{#if loading}
		<div class="space-y-3">
			{#each Array(4) as _, i}
				<div class="flex animate-pulse items-center justify-between rounded-lg bg-white p-4 shadow">
					<div class="flex items-center gap-3">
						<div class="h-10 w-10 rounded bg-gray-200" />
						<div>
							<div class="mb-2 h-3 w-32 rounded bg-gray-200" />
							<div class="h-3 w-24 rounded bg-gray-100" />
						</div>
					</div>
					<div class="h-3 w-16 rounded bg-gray-100" />
				</div>
			{/each}
		</div>
	{:else}
		<!-- ============================
		       LISTA DE MANGAS
		     ============================ -->
		<div class="space-y-4">
			{#each filteredMangas as manga}
				<div class="rounded-lg bg-white shadow">
					<!-- ============================
					        CABECERA ACORDEÓN
					     ============================ -->
					<div
						class="flex cursor-pointer items-center justify-between border-b px-4 py-3 hover:bg-gray-50"
						on:click={() => toggleManga(manga.id)}
						role="button"
						tabindex="0"
					>
						<div class="flex items-center gap-3">
							<img src={manga.image_url} alt={manga.name} class="h-10 w-10 rounded object-cover" />
							<div>
								<p class="font-semibold text-gray-800">{manga.name}</p>
								<p class="text-xs text-gray-500">{manga.author}</p>
							</div>
						</div>

						<span class="text-sm text-gray-500">
							{selectedMangaId === manga.id ? '▲ Ocultar' : '▼ Ver tomos'}
						</span>
					</div>

					<!-- ============================
					        CONTENIDO ACORDEÓN
					     ============================ -->
					{#if selectedMangaId === manga.id}
						<div class="space-y-3 p-4">
							<!-- ============================
							       FILTRO AVANZADO + NUEVO TOMO
							     ============================ -->
							<div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
								<!-- FILTRO AVANZADO -->
								<div class="flex items-center gap-2">
									<!-- SELECT -->
									<select
										bind:value={tomeFilterFieldByManga[manga.id]}
										class="rounded border bg-white px-3 py-2 text-sm"
									>
										<option value="">Filtrar por...</option>
										<option value="volumen">Volumen</option>
										<option value="type">Tipo</option>
										<option value="isbn">ISBN</option>
										<option value="stock">Stock</option>
									</select>

									<!-- INPUT -->
									<input
										bind:value={tomeFilterValueByManga[manga.id]}
										placeholder="Buscar..."
										class="rounded border px-3 py-2 text-sm"
									/>
								</div>

								<!-- BOTÓN NUEVO TOMO -->
								<button
									on:click={() => openCreate(manga.id)}
									class="rounded bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700"
								>
									+ Nuevo tomo
								</button>
							</div>

							<!-- ============================
							       TABLA DE TOMOS
							     ============================ -->
							<table class="w-full text-sm">
								<thead class="bg-gray-50 text-gray-600">
									<tr>
										<!-- Ordenar volumen -->
										<th class="p-2 text-left">
											<button
												type="button"
												class="flex items-center gap-1 text-xs font-medium text-gray-700 hover:text-gray-900"
												on:click={() => toggleSort(manga.id, 'volumen')}
											>
												<span>Volumen</span>
												{#if tomeSortByManga[manga.id]?.field === 'volumen'}
													<span>{tomeSortByManga[manga.id].direction === 'asc' ? '▲' : '▼'}</span>
												{/if}
											</button>
										</th>

										<th class="p-2 text-left">ISBN</th>
										<th class="p-2 text-left">Tipo</th>
										<th class="p-2 text-left">EAN</th>

										<!-- Ordenar precio -->
										<th class="p-2 text-left">
											<button
												type="button"
												class="flex items-center gap-1 text-xs font-medium text-gray-700 hover:text-gray-900"
												on:click={() => toggleSort(manga.id, 'price')}
											>
												<span>Precio</span>
												{#if tomeSortByManga[manga.id]?.field === 'price'}
													<span>{tomeSortByManga[manga.id].direction === 'asc' ? '▲' : '▼'}</span>
												{/if}
											</button>
										</th>

										<!-- Ordenar stock -->
										<th class="p-2 text-left">
											<button
												type="button"
												class="flex items-center gap-1 text-xs font-medium text-gray-700 hover:text-gray-900"
												on:click={() => toggleSort(manga.id, 'stock')}
											>
												<span>Stock</span>
												{#if tomeSortByManga[manga.id]?.field === 'stock'}
													<span>{tomeSortByManga[manga.id].direction === 'asc' ? '▲' : '▼'}</span>
												{/if}
											</button>
										</th>

										<th class="p-2 text-left">Imagen</th>
										<th class="p-2 text-right">Acciones</th>
									</tr>
								</thead>

								<tbody>
									<!-- ============================
									       LOADING TOMOS
									     ============================ -->
									{#if loadingTomes[manga.id]}
										<tr>
											<td colspan="8" class="p-4 text-center text-gray-500"> Cargando tomos... </td>
										</tr>

										<!-- ============================
									       SIN TOMOS
									     ============================ -->
									{:else if !hasAnyTomes(manga.id)}
										<tr>
											<td colspan="8" class="p-4 text-center text-sm text-gray-500">
												No hay tomos registrados para este manga.
											</td>
										</tr>

										<!-- ============================
									       SIN RESULTADOS EN FILTRO
									     ============================ -->
									{:else if getFilteredSortedTomes(manga.id).length === 0}
										<tr>
											<td colspan="8" class="p-4 text-center text-sm text-gray-500">
												No se encontraron tomos para ese filtro.
											</td>
										</tr>

										<!-- ============================
									       TOMOS
									     ============================ -->
									{:else}
										{#each getFilteredSortedTomes(manga.id) as tome}
											<tr class="border-t hover:bg-gray-50" transition:fade={{ duration: 180 }}>
												<td class="p-2">{tome.volumen}</td>
												<td class="p-2">{tome.isbn}</td>
												<td class="p-2">{tome.type}</td>
												<td class="p-2">{tome.ean}</td>
												<td class="p-2">${tome.price}</td>

												<td
													class="p-2 {Number(tome.stock) < 5 ? 'font-semibold text-red-600' : ''}"
												>
													{tome.stock}
												</td>

												<td class="p-2">
													{#if tome.image_tomo_url}
														<img
															src={tome.image_tomo_url}
															alt="Portada"
															class="h-12 w-10 rounded object-cover"
														/>
													{:else}
														<span class="text-xs text-gray-400">Sin imagen</span>
													{/if}
												</td>

												<td class="space-x-2 p-2 text-right">
													<button
														on:click={() => openEdit(tome)}
														class="rounded bg-gray-100 px-3 py-1 text-xs hover:bg-gray-200"
													>
														Editar
													</button>
													<button
														on:click={() => removeTome(manga.id, tome.id)}
														class="rounded bg-red-50 px-3 py-1 text-xs text-red-600 hover:bg-red-100"
													>
														Eliminar
													</button>
												</td>
											</tr>
										{/each}
									{/if}
								</tbody>
							</table>

							<!-- ============================
							       PAGINACIÓN
							     ============================ -->
							{#if tomePagination[manga.id] && tomePagination[manga.id].total > tomePagination[manga.id].pageSize}
								<div class="mt-3 flex items-center justify-between text-xs text-gray-600">
									<span>
										Página {tomePagination[manga.id].page} de
										{Math.ceil(tomePagination[manga.id].total / tomePagination[manga.id].pageSize)}
									</span>

									<div class="space-x-2">
										<button
											class="rounded border px-2 py-1 disabled:opacity-50"
											on:click={() => changePage(manga.id, tomePagination[manga.id].page - 1)}
											disabled={tomePagination[manga.id].page === 1}
										>
											Anterior
										</button>

										<button
											class="rounded border px-2 py-1 disabled:opacity-50"
											on:click={() => changePage(manga.id, tomePagination[manga.id].page + 1)}
											disabled={tomePagination[manga.id].page >=
												Math.ceil(
													tomePagination[manga.id].total / tomePagination[manga.id].pageSize
												)}
										>
											Siguiente
										</button>
									</div>
								</div>
							{/if}
						</div>
					{/if}
				</div>
			{/each}
		</div>
	{/if}
	<!-- ============================
	       MODAL (CREAR / EDITAR TOMO)
	     ============================ -->
	{#if showForm}
		<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
			<div class="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
				<h2 class="mb-4 text-lg font-semibold text-gray-900">
					{editing ? 'Editar tomo' : 'Nuevo tomo'}
				</h2>

				<div class="space-y-3 text-sm">
					<input
						bind:value={form.volumen}
						type="number"
						placeholder="Volumen"
						class="w-full rounded border px-3 py-2"
					/>

					<input
						bind:value={form.isbn}
						type="text"
						placeholder="ISBN"
						class="w-full rounded border px-3 py-2"
					/>

					<input
						bind:value={form.type}
						type="text"
						placeholder="Tipo (ej. Tankobon)"
						class="w-full rounded border px-3 py-2"
					/>

					<input
						bind:value={form.ean}
						type="text"
						placeholder="EAN"
						class="w-full rounded border px-3 py-2"
					/>

					<input
						bind:value={form.price}
						type="number"
						placeholder="Precio"
						class="w-full rounded border px-3 py-2"
					/>

					<input
						bind:value={form.stock}
						type="number"
						placeholder="Stock"
						class="w-full rounded border px-3 py-2"
					/>

					<!-- COMBO DE SERIE/MANGA -->
					<div>
						<label for="mangaSelect" class="mb-1 block text-sm font-medium text-gray-700">
							Manga asociado
						</label>

						<select
							id="mangaSelect"
							bind:value={form.book_series_id}
							class="w-full rounded border bg-white px-3 py-2"
						>
							<option value="">Seleccionar manga</option>

							{#each mangas as m}
								<option value={m.id}>{m.name}</option>
							{/each}
						</select>
					</div>

					<!-- IMAGEN -->
					<div class="rounded border px-3 py-2">
						<label for="tomeImage" class="mb-1 block text-sm font-medium text-gray-700">
							Portada
						</label>

						<input
							id="tomeImage"
							type="file"
							accept=".jpg,.jpeg,.png"
							on:change={handleFile}
							class="block w-full cursor-pointer text-sm
							       file:rounded file:bg-red-600
							       file:px-3 file:py-1 file:text-white
							       hover:file:bg-red-700"
						/>

						<!-- PREVIEW -->
						{#if form.image}
							<img
								src={URL.createObjectURL(form.image)}
								alt="Preview"
								class="mt-3 max-h-40 rounded border"
							/>
						{:else if imagePreview}
							<img src={imagePreview} alt="Preview" class="mt-3 max-h-40 rounded border" />
						{/if}
					</div>
				</div>

				<!-- BOTONES -->
				<div class="mt-6 flex justify-end space-x-2">
					<button on:click={() => (showForm = false)} class="rounded bg-gray-100 px-4 py-2">
						Cancelar
					</button>

					<button
						on:click={submitForm}
						disabled={loadingSubmit}
						class="rounded px-4 py-2 text-white
							{loadingSubmit ? 'cursor-not-allowed bg-red-400' : 'bg-red-600 hover:bg-red-700'}"
					>
						{#if loadingSubmit}
							Guardando...
						{:else}
							Guardar
						{/if}
					</button>
				</div>
			</div>
		</div>
	{/if}
</div>
