<script lang="ts">
	import { onMount } from 'svelte';
	import {
		getAdminMangas,
		createAdminManga,
		updateAdminManga,
		deleteAdminManga,
		getAdminEditorials
	} from '$lib/services/admin';
	import { toast } from 'svelte-sonner';

	let loading = true;
	let mangas: any[] = [];
	let filtered: any[] = [];
	let editorials: any[] = [];
	let errorMsg = '';
	let showForm = false;
	let editing: any = null;
	let imagePreview: string | null = null;
	let saving = false;

	let filterField = 'titulo';
	let filterText = '';


	let form = {
		name: '',
		author: '',
		genre: [] as string[],
		issn: '',
		editorialId: '',
		image: null as File | null
	};


	let genreInput = '';

	onMount(async () => {
		await Promise.all([loadMangas(), loadEditorials()]);
	});

	async function loadMangas() {
		try {
			loading = true;
			errorMsg = '';
			const data = await getAdminMangas();
			mangas = data;
			filtered = data;
		} catch (e: any) {
			errorMsg = e.message;
			toast.error('Error al cargar los mangas');
		} finally {
			loading = false;
		}
	}

	async function loadEditorials() {
		try {
			editorials = await getAdminEditorials();
		} catch (e: any) {

			toast.error('Error al cargar editoriales');
			editorials = [];
		}
	}

	function applyFilters() {
		let data = [...mangas];
		if (filterText.trim() !== '') {
			const q = filterText.toLowerCase();
			data = data.filter((m) => {
				if (filterField === 'titulo') return (m.name || '').toLowerCase().includes(q);
				if (filterField === 'autor') return (m.author || '').toLowerCase().includes(q);

				
				if (filterField === 'genero') {
					if (Array.isArray(m.genre)) {
						return m.genre.join(' ').toLowerCase().includes(q);
					}
					return String(m.genre || '')
						.toLowerCase()
						.includes(q);
				}

				if (filterField === 'editorial')
					return (m.editorial?.name || m.editorial || '').toLowerCase().includes(q);

				if (filterField === 'issn') return (m.issn || '').toLowerCase().includes(q);

				return true;
			});
		}
		filtered = data;
	}

	function openEdit(manga: any) {
		editing = manga;

		form = {
			name: manga.name || '',
			author: manga.author || '',
			genre: Array.isArray(manga.genre) ? [...manga.genre] : [],
			issn: manga.issn || '',
			editorialId: manga.editorial?.id || '',
			image: null
		};

		imagePreview = manga.image_url ?? null;
		genreInput = '';
		showForm = true;
	}

	function openCreate() {
		editing = null;
		form = {
			name: '',
			author: '',
			genre: [] as string[],
			issn: '',
			editorialId: '',
			image: null
		};
		genreInput = '';
		imagePreview = null;
		showForm = true;
	}

	function addGenre() {
		const g = genreInput.trim();
		if (!g) return;

		if (!form.genre.includes(g)) {
			form.genre = [...form.genre, g]; 
		}

		genreInput = '';
	}

	function removeGenre(i: number) {
		form.genre = form.genre.filter((_, idx) => idx !== i); 
	}

	function handleFile(event: Event) {
		const input = event.target as HTMLInputElement;
		if (input.files && input.files[0]) {
			const file = input.files[0];
			form.image = file;
			imagePreview = URL.createObjectURL(file);
		}
	}

	async function submitForm() {
		if (saving) return;
		saving = true;

		try {
			if (editing) {
				await updateAdminManga(editing.id, {
					name: form.name,
					author: form.author,
					genre: form.genre, 
					issn: form.issn,
					editorialId: form.editorialId
				});
				toast.success('Manga actualizado');
			} else {
				if (!(form.image instanceof File)) {
					toast.error('Debes subir una imagen');
					saving = false;
					return;
				}

				await createAdminManga({
					name: form.name,
					author: form.author,
					genre: form.genre.join(','),
					issn: form.issn,
					editorialId: form.editorialId,
					image: form.image
				});

				toast.success('Manga creado');
			}

			showForm = false;
			await loadMangas();
		} catch (e: any) {
			toast.error(e.message || 'Error al guardar');
		} finally {
			saving = false;
		}
	}

	async function remove(id: string) {
		if (!confirm('¿Eliminar manga?')) return;
		try {
			await deleteAdminManga(id);
			toast.success('Manga eliminado');
			await loadMangas();
		} catch (e: any) {
			toast.error(e.message || 'Error al eliminar');
		}
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<h1 class="text-xl font-semibold text-gray-900">Mangas</h1>
		<button on:click={openCreate} class="rounded-lg bg-red-600 px-4 py-2 text-sm text-white">
			+ Nuevo manga
		</button>
	</div>

	<div class="flex items-center gap-2">
		<select bind:value={filterField} class="rounded-md border bg-white px-2 py-1 text-sm">
			<option value="titulo">Título</option>
			<option value="autor">Autor</option>
			<option value="genero">Género</option>
			<option value="editorial">Editorial</option>
			<option value="issn">ISSN</option>
		</select>
		<input
			bind:value={filterText}
			on:input={applyFilters}
			placeholder="Buscar..."
			class="w-60 rounded-md border bg-white px-2 py-1 text-sm"
		/>
	</div>

	{#if loading}
		<div class="rounded-lg bg-white p-6 shadow">Cargando...</div>
	{:else}
		<div class="overflow-hidden rounded-lg bg-white shadow">
			<table class="w-full text-sm">
				<thead class="bg-gray-50 text-gray-500">
					<tr>
						<th class="px-4 py-2 text-left">Título</th>
						<th class="px-4 py-2 text-left">Autor</th>
						<th class="px-4 py-2 text-left">Género</th>
						<th class="px-4 py-2 text-left">Editorial</th>
						<th class="px-4 py-2 text-right">Acciones</th>
					</tr>
				</thead>
				<tbody>
					{#each filtered as manga}
						<tr class="border-t hover:bg-gray-50">
							<td class="px-4 py-2">{manga.name}</td>
							<td class="px-4 py-2">{manga.author}</td>
							<td class="px-4 py-2">
								{#if Array.isArray(manga.genre)}
									{manga.genre.join(', ')}
								{:else}
									{manga.genre}
								{/if}
							</td>
							<td class="px-4 py-2">{manga.editorial?.name ?? 'Sin editorial'}</td>
							<td class="space-x-2 px-4 py-2 text-right">
								<button
									on:click={() => openEdit(manga)}
									class="rounded bg-gray-100 px-3 py-1 text-xs hover:bg-gray-200">Editar</button
								>
								<button
									on:click={() => remove(manga.id)}
									class="rounded bg-red-50 px-3 py-1 text-xs text-red-600 hover:bg-red-100"
									>Eliminar</button
								>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/if}

	{#if showForm}
		<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
			<div class="w-full max-w-lg space-y-4 rounded-lg bg-white p-6 shadow-xl">
				<h2 class="text-lg font-semibold text-gray-900">
					{editing ? 'Editar manga' : 'Nuevo manga'}
				</h2>

				<div class="space-y-3 text-sm">
					<input
						bind:value={form.name}
						type="text"
						placeholder="Título"
						class="w-full rounded border px-3 py-2"
					/>
					<input
						bind:value={form.author}
						type="text"
						placeholder="Autor"
						class="w-full rounded border px-3 py-2"
					/>

					<div class="space-y-2">
						<label for="genreInput" class="text-sm font-medium">Géneros</label>

						<div class="flex gap-2">
							<input
								id="genreInput"
								bind:value={genreInput}
								type="text"
								placeholder="Añadir género"
								class="w-full rounded border px-3 py-2"
								on:keydown={(e) => e.key === 'Enter' && (e.preventDefault(), addGenre())}
							/>
							<button
								on:click={addGenre}
								type="button"
								class="rounded bg-gray-200 px-3 py-2 text-sm hover:bg-gray-300"
							>
								+
							</button>
						</div>

						<div class="flex flex-wrap gap-2">
							{#each form.genre as g, i}
								<span class="flex items-center gap-1 rounded bg-gray-100 px-2 py-1 text-xs">
									{g}
									<button
										type="button"
										on:click={() => removeGenre(i)}
										class="text-red-600 hover:text-red-800"
									>
										✕
									</button>
								</span>
							{/each}
						</div>
					</div>

					<input
						bind:value={form.issn}
						type="text"
						placeholder="ISSN"
						class="w-full rounded border px-3 py-2"
					/>

					<select bind:value={form.editorialId} class="w-full rounded border px-3 py-2">
						<option value="">Seleccionar editorial</option>
						{#each editorials as e}
							<option value={e.id}>{e.name}</option>
						{/each}
					</select>

					<!-- Imagen -->
					<div class="rounded border px-3 py-2">
						<label for="image" class="mb-1 block text-sm font-medium text-gray-700">
							Portada (JPG o PNG)
						</label>
						<input
							id="image"
							name="image"
							type="file"
							accept=".jpg,.jpeg,.png,image/jpeg,image/png"
							on:change={handleFile}
							class="block w-full cursor-pointer text-sm text-gray-700 file:mr-3 file:rounded file:border-0 file:bg-red-600 file:px-3 file:py-1 file:text-white hover:file:bg-red-700"
						/>

						{#if form.image}
							<div class="mt-3">
								<img
									src={URL.createObjectURL(form.image)}
									alt="Vista previa"
									class="max-h-40 rounded border"
								/>
							</div>
						{:else if imagePreview}
							<div class="mt-3">
								<img src={imagePreview} alt="Portada actual" class="max-h-40 rounded border" />
							</div>
						{/if}
					</div>
				</div>

				<div class="flex justify-end space-x-2">
					<button
						type="button"
						on:click={() => (showForm = false)}
						class="rounded bg-gray-100 px-4 py-2"
					>
						Cancelar
					</button>

					<button
						type="button"
						on:click={submitForm}
						class="rounded bg-red-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
						disabled={saving}
					>
						{#if saving}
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
