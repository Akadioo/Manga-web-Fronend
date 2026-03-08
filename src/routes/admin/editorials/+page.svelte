<script lang="ts">
	import {
		getAdminEditorials,
		createAdminEditorial,
		updateAdminEditorial,
		deleteAdminEditorial
	} from '$lib/services/admin';
	import { onMount } from 'svelte';

	let editorials: any[] = [];
	let loading = true;
	let showForm = false;
	let editing: any = null;

	let form = {
		name: '',
		website: '',
		country: '',
		phone: '',
		contact_email: ''
	};

	async function loadData() {
		loading = true;
		try {
			editorials = await getAdminEditorials();
		} finally {
			loading = false;
		}
	}

	function openCreate() {
		editing = null;
		form = {
			name: '',
			website: '',
			country: '',
			phone: '',
			contact_email: ''
		};
		showForm = true;
	}

	function openEdit(item: any) {
		editing = item;
		form = {
			name: item.name,
			website: item.website || '',
			country: item.country || '',
			phone: item.phone || '',
			contact_email: item.contact_email || ''
		};
		showForm = true;
	}

	async function submitForm() {
		if (!form.name) return;
		if (editing) {
			await updateAdminEditorial(editing.id, form);
		} else {
			await createAdminEditorial(form);
		}
		showForm = false;
		await loadData();
	}

	async function remove(id: string) {
		if (!confirm('¿Eliminar editorial?')) return;
		await deleteAdminEditorial(id);
		await loadData();
	}

	onMount(loadData);
</script>

<div class="mb-4 flex items-center justify-between">
	<h1 class="text-2xl font-bold text-gray-900">Editoriales</h1>
	<button
		class="rounded-md bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
		on:click={openCreate}
	>
		Nueva editorial
	</button>
</div>

{#if loading}
	<p class="text-sm text-gray-500">Cargando...</p>
{:else}
	<div class="overflow-hidden rounded-lg bg-white shadow">
		<table class="w-full text-sm">
			<thead class="border-b bg-gray-50">
				<tr class="text-left text-gray-500">
					<th class="px-3 py-2">Nombre</th>
					<th class="px-3 py-2">País</th>
					<th class="px-3 py-2">Sitio</th>
					<th class="w-32 px-3 py-2 text-right"></th>
				</tr>
			</thead>
			<tbody>
				{#each editorials as ed}
					<tr class="border-b last:border-0">
						<td class="px-3 py-2">{ed.name}</td>
						<td class="px-3 py-2">{ed.country}</td>
						<td class="px-3 py-2 text-xs text-blue-600">{ed.website}</td>
						<td class="space-x-2 px-3 py-2 text-right">
							<button
								class="rounded bg-gray-100 px-3 py-1 text-xs hover:bg-gray-200"
								on:click={() => openEdit(ed)}
							>
								Editar
							</button>
							<button
								class="rounded bg-red-100 px-3 py-1 text-xs text-red-700 hover:bg-red-200"
								on:click={() => remove(ed.id)}
							>
								Eliminar
							</button>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
{/if}

{#if showForm}
	<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
		<div class="w-full max-w-md space-y-4 rounded-lg bg-white p-6">
			<h2 class="text-lg font-semibold text-gray-900">
				{editing ? 'Editar editorial' : 'Nueva editorial'}
			</h2>
			<div class="space-y-3">
				<input
					class="w-full rounded border px-3 py-2 text-sm"
					placeholder="Nombre"
					bind:value={form.name}
				/>
				<input
					class="w-full rounded border px-3 py-2 text-sm"
					placeholder="Sitio web"
					bind:value={form.website}
				/>
				<input
					class="w-full rounded border px-3 py-2 text-sm"
					placeholder="País"
					bind:value={form.country}
				/>
				<input
					class="w-full rounded border px-3 py-2 text-sm"
					placeholder="Teléfono"
					bind:value={form.phone}
				/>
				<input
					class="w-full rounded border px-3 py-2 text-sm"
					placeholder="Email de contacto"
					bind:value={form.contact_email}
				/>
			</div>
			<div class="flex justify-end gap-2 pt-3">
				<button class="rounded border px-4 py-2 text-sm" on:click={() => (showForm = false)}>
					Cancelar
				</button>
				<button class="rounded bg-red-600 px-4 py-2 text-sm text-white" on:click={submitForm}>
					Guardar
				</button>
			</div>
		</div>
	</div>
{/if}
