<script lang="ts">
	import { onMount } from 'svelte';
	import { getAdminUsers, updateAdminUser, deleteAdminUser } from '$lib/services/admin';
	import { toast } from 'svelte-sonner';

	let loading = true;
	let users: any[] = [];
	let filtered: any[] = [];
	let filterField = 'nombre';
	let filterText = '';
	let showForm = false;
	let editing: any = null;

	let form = { name: '', surname: '', phone: '', type: 'USER' };

	onMount(loadUsers);

	async function loadUsers() {
		try {
			loading = true;
			const data = await getAdminUsers();
			users = data;
			filtered = data;
		} catch (e: any) {
			toast.error(e.message || 'Error cargando usuarios');
		} finally {
			loading = false;
		}
	}

	function applyFilters() {
		const q = filterText.toLowerCase();
		filtered = users.filter((u) => {
			if (filterField === 'nombre') return `${u.name} ${u.surname}`.toLowerCase().includes(q);
			if (filterField === 'correo') return (u.email || '').toLowerCase().includes(q);
			if (filterField === 'telefono') return (u.phone || '').toLowerCase().includes(q);
			if (filterField === 'rol') return (u.type || '').toLowerCase().includes(q);
			return true;
		});
	}

	function openEdit(user: any) {
		editing = user;
		form = {
			name: user.name,
			surname: user.surname,
			phone: user.phone,
			type: user.type
		};
		showForm = true;
	}

	async function submitForm() {
		try {
			await updateAdminUser(editing.id, form);
			toast.success('Usuario actualizado correctamente');
			showForm = false;
			await loadUsers();
		} catch (e: any) {
			toast.error(e.message || 'Error al actualizar usuario');
		}
	}

	async function remove(id: string) {
		if (!confirm('¿Eliminar usuario?')) return;
		try {
			await deleteAdminUser(id);
			toast.success('Usuario eliminado');
			await loadUsers();
		} catch (e: any) {
			toast.error('Error al eliminar usuario');
		}
	}
</script>

<div class="space-y-6">
	<h1 class="text-xl font-semibold text-gray-900">Usuarios</h1>

	<div class="flex items-center gap-2">
		<select bind:value={filterField} class="rounded-md border bg-white px-2 py-1 text-sm">
			<option value="nombre">Nombre</option>
			<option value="correo">Correo</option>
			<option value="telefono">Teléfono</option>
			<option value="rol">Rol</option>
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
						<th class="px-4 py-2 text-left">Nombre</th>
						<th class="px-4 py-2 text-left">Correo</th>
						<th class="px-4 py-2 text-left">Teléfono</th>
						<th class="px-4 py-2 text-left">Rol</th>
						<th class="px-4 py-2 text-right">Acciones</th>
					</tr>
				</thead>
				<tbody>
					{#each filtered as user}
						<tr class="border-t hover:bg-gray-50">
							<td class="px-4 py-2">{user.name} {user.surname}</td>
							<td class="px-4 py-2">{user.email}</td>
							<td class="px-4 py-2">{user.phone}</td>
							<td class="px-4 py-2 capitalize">{user.type}</td>
							<td class="space-x-2 px-4 py-2 text-right">
								<button
									on:click={() => openEdit(user)}
									class="rounded bg-gray-100 px-3 py-1 text-xs hover:bg-gray-200">Editar</button
								>
								<button
									on:click={() => remove(user.id)}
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
				<h2 class="text-lg font-semibold text-gray-900">Editar usuario</h2>
				<div class="space-y-3 text-sm">
					<input
						bind:value={form.name}
						type="text"
						placeholder="Nombre"
						class="w-full rounded border px-3 py-2"
					/>
					<input
						bind:value={form.surname}
						type="text"
						placeholder="Apellido"
						class="w-full rounded border px-3 py-2"
					/>
					<input
						bind:value={form.phone}
						type="text"
						placeholder="Teléfono"
						class="w-full rounded border px-3 py-2"
					/>
					<select bind:value={form.type} class="w-full rounded border px-3 py-2">
						<option value="USER">USER</option>
						<option value="ADMIN">ADMIN</option>
					</select>
				</div>
				<div class="flex justify-end space-x-2">
					<button on:click={() => (showForm = false)} class="rounded bg-gray-100 px-4 py-2"
						>Cancelar</button
					>
					<button on:click={submitForm} class="rounded bg-red-600 px-4 py-2 text-white"
						>Guardar</button
					>
				</div>
			</div>
		</div>
	{/if}
</div>
